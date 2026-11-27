# AIRSTAGE Mini – Zepp OS

A companion application for controlling Fujitsu AIRSTAGE air conditioners directly from Amazfit smartwatches running Zepp OS.

The application communicates with the AIRSTAGE Mini API backend to retrieve the air conditioner status and send control commands.

## Features

- Read current air conditioner status
- Turn the air conditioner ON or OFF
- Change operating mode
- Adjust target temperature
- Change fan speed
- Support for round and square smartwatch displays

## Requirements

- Amazfit smartwatch running Zepp OS
- AIRSTAGE Mini API backend
- Network connection between the smartwatch and the API

## Supported Devices

Developed and tested primarily on:

- Amazfit Balance 2

Other Zepp OS devices may be supported depending on their API level and display configuration.

## Backend

The application requires the AIRSTAGE Mini API backend:

[Airstage Mini API](https://github.com/chebishev/airstagemini-api) Inspired by [pyairstage](https://github.com/danielkaldheim/pyairstage)

## Security

API requests are authenticated using an API key.

HTTPS is recommended to protect communication between the smartwatch and the backend.

## License

MIT License
