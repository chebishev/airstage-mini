# Airstage Mini – Zepp OS

A companion application for controlling Fujitsu Airstage air conditioners directly from Amazfit smartwatches running Zepp OS.

The application communicates with the Airstage Mini API backend to retrieve the air conditioner status and send control commands.

## Features

- Read current air conditioner status
- Turn the air conditioner ON or OFF
- Change operating mode
- Adjust target temperature
- Change fan speed
- There are settings where you can set:
-- Your own API_KEY
-- Your own server URL
-- Your own endpoints for getting/setting state of the AC
- Support for round and square smartwatch displays

## Requirements

- Amazfit smartwatch running Zepp OS
- Airstage Mini API backend
- Network connection between the smartwatch and the API

## Supported Devices

Developed and tested primarily on:

- Amazfit GTR 4, Balance, Balance 2, Bip 6

Supported devices - API Level 3+

## Backend

The application requires the AIRSTAGE Mini API backend:

[Airstage Mini API](https://github.com/chebishev/airstagemini-api) Inspired by [pyairstage](https://github.com/danielkaldheim/pyairstage)

### How to run the provided Python server at home on Windows PC:
[![YouTube](./screenshots/IMeZtNZxfIttQ.png)](https://youtu.be/yL9Y_t3jMNs)

## Security

API requests are authenticated using an API key.

HTTPS is recommended to protect communication between the smartwatch and the backend.

## License

MIT License

## Screenshots
![Image](./screenshots/round.png)
![Image](./screenshots/square.png)
![Image](./screenshots/settings.jpg)

## Demo Video
[![YouTube](./screenshots/thumbnail.jpg)](https://youtu.be/ot1mcGl4_eYZw)
