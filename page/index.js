import { BasePage } from "@zeppos/zml/base-page";
import {
  createWidget,
  widget,
  deleteWidget
} from "@zos/ui";
import { pickerColumn, FETCH_RESULT_TEXT } from "zosLoader:./index.[pf].layout.js";
import { MODE, FAN, TEMPERATURES, STATES } from "../modules/constants";
import { Vibrator } from "@zos/sensor";
import { setPageBrightTime } from "@zos/display";

const vibrator = new Vibrator();
let messageWidget = null
let pickerWidget = null

showMessage = (text) => {
  messageWidget = createWidget(widget.TEXT, {
    ...FETCH_RESULT_TEXT,
    text: text,
  })
}

Page(
  BasePage({
    state: {
      selectedValues: [],
      message: null
    },

    onInit() {
      setPageBrightTime({ brightTime: 60000 });
    },

    build() {
      this.fetchStatus();
    },

    removeMessage() {
      if (messageWidget) {
        deleteWidget(messageWidget);
        messageWidget = null;
      }
      if (this.state.message) {
        this.state.message = null;
      }
    },

    fetchStatus() {
      this.state.message = "Loading AC state..."
      showMessage(this.state.message)

      this.request({
        method: "GET_STATUS",
      })
        .then((response) => {
          const status = response.result;

          if (!status || status.status !== "success" || !status.data) {
            const text = "Cannot read device status";
            this.removeMessage();
            showMessage(text)
            vibrator.start();
            return;
          }

          const fan = status.data.fan_speed
          const mode = status.data.operating_mode
          const temperature = String(status.data.temperature)
          const power = status.data.power

          this.state.selectedValues = [
            mode,
            fan,
            temperature,
            power ? "ON" : "OFF"
          ];

          pickerWidget = createWidget(widget.WIDGET_PICKER, {
            title: 'Airstage',
            subtitle: 'Fujitsu General',
            nb_of_columns: 4,
            init_col_index: 3, // focus on the power
            data_config: [
              {
                data_array: MODE,
                init_val_index: MODE.indexOf(mode),
                unit: 'Mode',
                support_loop: true,
                ...pickerColumn
              },
              {
                data_array: FAN,
                init_val_index: FAN.indexOf(fan),
                unit: 'Fan',
                support_loop: true,
                ...pickerColumn
              },
              {
                data_array: TEMPERATURES,
                init_val_index: TEMPERATURES.indexOf(temperature),
                unit: '°C',
                support_loop: true,
                ...pickerColumn
              },
              {
                data_array: STATES,
                init_val_index: power ? 0 : 1,
                unit: 'Power',
                support_loop: true,
                ...pickerColumn
              },
            ],
            picker_cb: (picker, eventType, column, valueIndex) => {

              if (eventType === 1 && column !== undefined) {

                const arrays = [MODE, FAN, TEMPERATURES, STATES];

                this.state.selectedValues[column] = arrays[column][valueIndex];
              }

              if (eventType === 2) {
                this.setState()
                vibrator.start();
              }
            },
          })
          this.removeMessage()
        }).catch((error) => {
          const text = String(error)
          this.removeMessage()
          showMessage(text)
          vibrator.start();
          return;
        });
    },
    setState() {
      const [mode, fan, temperature, power] = this.state.selectedValues;

      this.request({
        method: "SET_STATE",
        params: {
          mode,
          fan,
          temperature,
          power
        }
      })
        .then((response) => {
          deleteWidget(pickerWidget)
          if (response.result.status === "success") {
            this.state.message = "Settings updated successfully";
            showMessage(this.state.message)
            setTimeout(() => {
              this.removeMessage();
              this.fetchStatus();
            }, 2000);
          } else {
            this.state.message = "SET_STATE failed: " + JSON.stringify(response.result);
            showMessage(this.state.message)
            vibrator.start();
            setTimeout(() => {
              this.removeMessage();
              this.fetchStatus();
            }, 2000);
          }
        })
        .catch((error) => {
          this.state.message = "SET_STATE ERROR: " + String(error);
          showMessage(this.state.message)
          vibrator.start();
          setTimeout(() => {
            this.removeMessage();
            this.fetchStatus();
          }, 2000);
        });
    },
  })
);