const API_KEY = "put-your-superstrong-and-long-random-key-here"
const API_URL = "http://127.0.0.1:8000"
const GET_DATA_ENDPOINT = "/device/status"
const SET_STATE_ENDPOINT = "/device/settings"

AppSettingsPage({
    state: {
        apiKey: API_KEY,
        apiUrl: API_URL,
        getDataEndpoint: GET_DATA_ENDPOINT,
        setStateEndpoint: SET_STATE_ENDPOINT,
    },
    build(props) {
        this.loadState(props);

        return View(
            {},
            [
                Text(
                    {
                        style: {
                            margin: "1em 1em 0.5em 1em",
                            fontSize: "1.4rem",
                            fontWeight: "bold",
                            justifyContent: "center",
                        },
                    },
                    ["Airstage Mini Settings"]
                ),
                Section(
                    { title: "Server Settings:" },
                    [
                        TextInput({
                            label: "API Key",
                            value: this.state.apiKey,
                            placeholder: "put-your-superstrong-and-long-random-key-here",
                            onChange: (value) => {
                                this.state.apiKey = value;
                            },
                        }),
                        TextInput({
                            label: "API URL",
                            value: this.state.apiUrl,
                            placeholder: "http://127.0.0.1:8000",
                            onChange: (value) => {
                                this.state.apiUrl = value;
                            },
                        }),
                        TextInput({
                            label: "Get State Endpoint",
                            value: this.state.getDataEndpoint,
                            placeholder: "/device/status",
                            onChange: (value) => {
                                this.state.getDataEndpoint = value;
                            },
                        }),
                        TextInput({
                            label: "Set State Endpoint",
                            value: this.state.setStateEndpoint,
                            placeholder: "/device/settings",
                            onChange: (value) => {
                                this.state.setStateEndpoint = value;
                            },
                        }),
                    ]
                ),
                Button({
                    label: "Save Settings",
                    color: "primary",
                    style: {
                        display: "block",
                        margin: "1em",
                        width: "auto",
                        fontSize: "1.2rem",
                    },
                    onClick: () => {
                        this.saveSettings(props);
                    },
                }),
            ]
        );
    },
    loadState(props) {
        this.state.apiKey = props.settingsStorage.getItem("apiKey", API_KEY);
        this.state.apiUrl =
            props.settingsStorage.getItem("apiUrl", API_URL);
        this.state.getDataEndpoint =
            props.settingsStorage.getItem("getDataEndpoint", GET_DATA_ENDPOINT);
        this.state.setStateEndpoint =
            props.settingsStorage.getItem("setStateEndpoint", SET_STATE_ENDPOINT);
    },
    saveSettings(props) {
        props.settingsStorage.setItem("apiKey", this.state.apiKey.trim());
        props.settingsStorage.setItem("apiUrl", this.state.apiUrl.trim());
        props.settingsStorage.setItem("getDataEndpoint", this.state.getDataEndpoint.trim());
        props.settingsStorage.setItem("setStateEndpoint", this.state.setStateEndpoint.trim());
    },
})