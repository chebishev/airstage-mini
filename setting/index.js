const DEFAULTS = {
    apiKey: "put-api-key-here",
    apiUrl: "http://127.0.0.1:8000",
    getDataEndpoint: "/device/status",
    setStateEndpoint: "/device/settings",
};

AppSettingsPage({
    state: {
        ...DEFAULTS,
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
                        },
                    },
                    ["Airstage Mini Settings"]
                ),

                Section(
                    {},
                    [
                        TextInput({
                            label: "API Key",
                            value: this.state.apiKey,
                            placeholder: DEFAULTS.apiKey,
                            onChange: (value) => {
                                this.state.apiKey = value;
                            },
                        }),

                        TextInput({
                            label: "API URL",
                            value: this.state.apiUrl,
                            placeholder: DEFAULTS.apiUrl,
                            onChange: (value) => {
                                this.state.apiUrl = value;
                            },
                        }),

                        TextInput({
                            label: "Get State Endpoint",
                            value: this.state.getDataEndpoint,
                            placeholder: DEFAULTS.getDataEndpoint,
                            onChange: (value) => {
                                this.state.getDataEndpoint = value;
                            },
                        }),

                        TextInput({
                            label: "Set State Endpoint",
                            value: this.state.setStateEndpoint,
                            placeholder: DEFAULTS.setStateEndpoint,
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
        this.state.apiKey =
            props.settingsStorage.getItem("apiKey") || DEFAULTS.apiKey;

        this.state.apiUrl =
            props.settingsStorage.getItem("apiUrl") || DEFAULTS.apiUrl;

        this.state.getDataEndpoint =
            props.settingsStorage.getItem("getDataEndpoint") || DEFAULTS.getDataEndpoint;

        this.state.setStateEndpoint =
            props.settingsStorage.getItem("setStateEndpoint") || DEFAULTS.setStateEndpoint;
    },

    saveSettings(props) {
        const {
            apiKey,
            apiUrl,
            getDataEndpoint,
            setStateEndpoint,
        } = this.state;

        if (
            !apiKey.trim() ||
            !apiUrl.trim() ||
            !getDataEndpoint.trim() ||
            !setStateEndpoint.trim()
        ) {
            return;
        }

        props.settingsStorage.setItem("apiKey", apiKey.trim());
        props.settingsStorage.setItem("apiUrl", apiUrl.trim());
        props.settingsStorage.setItem("getDataEndpoint", getDataEndpoint.trim());
        props.settingsStorage.setItem("setStateEndpoint", setStateEndpoint.trim());
    },
})