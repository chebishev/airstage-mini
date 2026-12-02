import { BaseSideService } from "@zeppos/zml/base-side";

async function fetchData(res, path, method = "GET", data = null) {
  const API_KEY = settings.settingsStorage.getItem("apiKey");
  const API_URL = settings.settingsStorage.getItem("apiUrl");
  
  try {
    const response = await fetch({
      url: `${API_URL}${path}`,
      method,
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": API_KEY,
      },
      body: data !== null ? JSON.stringify(data) : undefined
    });
    
    let resBody = response.body;

    if (typeof resBody === "string") {
      try {
        resBody = JSON.parse(resBody);
      } catch {
        // Keep original response
      }
    }

    if (response.status < 200 || response.status >= 300) {
      res(null, {
        result: {
          status: "error",
          message: `HTTP ${response.status}: ${JSON.stringify(resBody)}`
        }
      });
      return;
    }


    res(null, { result: resBody });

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
    onRequest(req, res) {
      if (req.method === "GET_STATUS") {
        const endpoint =
          settings.settingsStorage.getItem("getDataEndpoint");

        fetchData(res, endpoint);
        return;
      }

      if (req.method === "SET_STATE") {
        const endpoint =
          settings.settingsStorage.getItem("setStateEndpoint");

        const temperature = Number(req.params.temperature);

        if (!Number.isFinite(temperature)) {
          res(null, {
            result: "ERROR",
            message: "Invalid temperature"
          });
          return;
        }

        fetchData(res, endpoint, "POST", {
          mode: req.params.mode,
          fan: req.params.fan,
          temperature,
          power: req.params.power === "ON"
        });
        return;
      }

      res(null, {
        result: "ERROR",
        message: `Unknown method: ${req.method}`
      });
    },
  })
);