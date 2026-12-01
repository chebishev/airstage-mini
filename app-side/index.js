
import { BaseSideService } from "@zeppos/zml/base-side";
const API_KEY = settings.settingsStorage.getItem("apiKey");
const API_URL = settings.settingsStorage.getItem("apiUrl");
const GET_DATA_ENDPOINT = settings.settingsStorage.getItem("getDataEndpoint");
const SET_STATE_ENDPOINT = settings.settingsStorage.getItem("setStateEndpoint");

async function fetchData(res, path, method = "GET", data = null) {
  try {
    const response = await fetch({
      url: `${API_URL}${path}`,
      method,
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": API_KEY,
      },
      body: data ? JSON.stringify(data) : undefined
    });

    const resBody =
      typeof response.body === "string"
        ? JSON.parse(response.body)
        : response.body;

    res(null, {
      result: resBody,
    });
  } catch (error) {
    console.log("fetchData error:", error);

    res(null, {
      result: "ERROR",
      message: String(error),
    });
  }
}

AppSideService(
  BaseSideService({
    onInit() { },

    onRequest(req, res) {
      console.log(res)
      console.log("ON REQUEST:", JSON.stringify(req));
      console.log("METHOD:", req.method);

      if (req.method === "GET_STATUS") {
        fetchData(res, GET_DATA_ENDPOINT);
        return;
      }

      if (req.method === "SET_STATE") {
        fetchData(res, SET_STATE_ENDPOINT, "POST", {
          mode: req.params.mode,
          fan: req.params.fan,
          temperature: Number(req.params.temperature),
          power: req.params.power === "ON"
        });
        return;
      }
    },

    onRun() { },

    onDestroy() { },
  })
);