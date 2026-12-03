import { BasePage } from "@zeppos/zml/base-page";
import {
  createWidget,
  widget,
  deleteWidget,
  prop,
} from "@zos/ui";
import { pickerColumn, FETCH_RESULT_TEXT } from "zosLoader:./index.[pf].layout.js";
import { MODE, FAN, TEMPERATURES, STATES } from "../modules/constants";
import { Vibrator } from "@zos/sensor";
import { setPageBrightTime } from "@zos/display";

const vibrator = new Vibrator();

let pickerWidget = null;
let messageWidget = null;
let isUpdating = false;

Page(
  BasePage({
    state: {
      selectedValues: [],
    },

    onInit() {
      setPageBrightTime({ brightTime: 60000 });
    },

    build() {
      this.showMessage("Airstage Mini \nConnecting...");
      this.fetchStatus();
    },

    showMessage(text) {
      if (messageWidget) {
        deleteWidget(messageWidget);
        messageWidget = null;
      }

      messageWidget = createWidget(widget.TEXT, {
        ...FETCH_RESULT_TEXT,
        text,
      });
    },

    showError(text) {
      if (pickerWidget) {
        pickerWidget.setProperty(prop.SUBTITLE, text);
        return;
      }

      this.showMessage(text);
    },

    fetchStatus() {
      this.request({
        method: "GET_STATUS",
      })
        .then((response) => {
          const status = response.result;

          if (!status || status.status !== "success" || !status.data) {
            this.showError("Cannot read device status");
            vibrator.start();
            return;
          }

          const model = status.data.model;
          const connectionStatus = status.data.status;
          const fan = status.data.fan_speed;
          const mode = status.data.operating_mode;
          const temperature = String(status.data.temperature);
          const power = status.data.power;

          this.state.selectedValues = [
            mode,
            fan,
            temperature,
            power ? "ON" : "OFF",
          ];

          if (messageWidget) {
            deleteWidget(messageWidget);
            messageWidget = null;
          }

          if (pickerWidget) {
            deleteWidget(pickerWidget);
            pickerWidget = null;
          }

          pickerWidget = createWidget(widget.WIDGET_PICKER, {
            title: model,
            subtitle: connectionStatus,
            nb_of_columns: 4,
            init_col_index: 3,
            data_config: [
              {
                data_array: MODE,
                init_val_index: MODE.indexOf(mode),
                unit: "Mode",
                support_loop: true,
                ...pickerColumn,
              },
              {
                data_array: FAN,
                init_val_index: FAN.indexOf(fan),
                unit: "Fan",
                support_loop: true,
                ...pickerColumn,
              },
              {
                data_array: TEMPERATURES,
                init_val_index: TEMPERATURES.indexOf(temperature),
                unit: "°C",
                support_loop: true,
                ...pickerColumn,
              },
              {
                data_array: STATES,
                init_val_index: power ? 0 : 1,
                unit: "Power",
                support_loop: true,
                ...pickerColumn,
              },
            ],

            picker_cb: (picker, eventType, column, valueIndex) => {
              if (isUpdating) return;

              if (eventType === 1 && column !== undefined) {
                const arrays = [MODE, FAN, TEMPERATURES, STATES];
                this.state.selectedValues[column] = arrays[column][valueIndex];
              }

              if (eventType === 2) {
                this.setState();
              }
            },
          });
        })
        .catch((error) => {
          this.showError(String(error));
          vibrator.start();
        });
    },

    setState() {
      if (isUpdating || !pickerWidget) return;

      isUpdating = true;

      const [mode, fan, temperature, power] = this.state.selectedValues;

      pickerWidget.setProperty(prop.SUBTITLE, "Updating...");

      this.request({
        method: "SET_STATE",
        params: {
          mode,
          fan,
          temperature,
          power,
        },
      })
        .then((response) => {
          const result = response.result;

          if (result && result.status === "success") {
            pickerWidget.setProperty(
              prop.SUBTITLE,
              "Update successful"
            );
          } else {
            pickerWidget.setProperty(prop.SUBTITLE, "Update failed");
            vibrator.start();
          }
        })
        .catch((error) => {
          pickerWidget.setProperty(
            prop.SUBTITLE,
            "SET_STATE error"
          );
          vibrator.start();
        })
        .then(() => {
          setTimeout(() => {
            isUpdating = false;
            this.fetchStatus();
          }, 2000);
        });
    },
  })
);