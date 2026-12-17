# Hourglass

Hourglass is a Signal K plugin for displaying an hourglass-style widget in Freeboard.

This repository currently contains the project infrastructure. The widget implementation and its configuration will be added in follow-up work.

## Requirements

- Signal K server 2.35.0 or newer
- Node.js 22 or newer

## Installation

Install through the Signal K App Store or use `npm install signalk-hourglass`.

## Development

```powershell
npm install
npm test
npm run build
```

## HTTP endpoints

| Endpoint | Purpose |
|---|---|
| `/plugins/signalk-hourglass/status` | Reports whether the plugin is running |

## Project status

Hourglass is planned as a normal Freeboard-SK plotter widget: an iframe hosted by the plugin and registered through the `plotterExtensions` resource API.

The first implementation task is to define the widget inputs and behavior, then register the manifest and iframe assets.
