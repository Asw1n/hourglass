# Copilot Instructions for Hourglass

## Project goal

Hourglass is a Signal K plugin that provides an hourglass widget for Freeboard.

## Architecture

- The plugin entry point is `index.js`.
- Public assets live in `public/` and must run offline without a build step.
- The plugin identifier and npm package name must remain `signalk-hourglass`.
- HTTP routes belong in `registerWithRouter()`.
- Plugin settings must be accessible without external services.

## Fix strategy

Prefer upstream fixes over downstream workarounds. If missing or incorrect Signal K data is the root cause, fix the provider or data metadata first rather than hiding the problem in the widget.

## Development rules

- Use Node.js built-in tests.
- Keep hot data callbacks synchronous and guard numeric values with `Number.isFinite`.
- Stop all timers and resources cleanly in `stop()`.
- Validate all HTTP inputs at route boundaries.
- Do not store runtime files under `__dirname` or `process.cwd()`.
- Keep public assets local and avoid CDN dependencies.
- Match the Signal K webapp style when creating the widget UI.
