---
name: freeboard-widget
description: 'Build a Freeboard SK plotter widget or iframe overlay for a Signal K plugin.'
---

# Freeboard Widget Development

Freeboard widgets are Signal K plotter extensions.

## Required architecture

- Register a read-only `plotterExtensions` resource provider in `start()`.
- Re-register it on every start; do not keep it behind a stale provider-registration flag.
- Mount public widget assets on a namespaced route such as `/plotterext/signalk-hourglass/`.
- Publish `widgets` and optional `panels.iframe` entries in the manifest.
- Use `signalk-plotterext-bus/extension` for iframe communication.
- Keep runtime subscriptions and timers inside the widget, with explicit cleanup.
- Store configuration per widget placement through Freeboard instance state.

## Manifest

```js
{
  name: 'Hourglass',
  apiVersion: '1',
  requires: ['widgets', 'panels.iframe', 'signalk.stream'],
  optional: ['display', 'units'],
  widgets: [{
    id: 'hourglass',
    title: 'Hourglass',
    type: 'iframe',
    url: '/plotterext/signalk-hourglass/widget.html',
    size: '1x1',
    configPanel: 'settings'
  }],
  panels: [{
    id: 'settings',
    title: 'Settings',
    type: 'iframe',
    url: '/plotterext/signalk-hourglass/settings.html'
  }]
}
```

Valid sizes are `1x1`, `2x1`, `1x2`, and `2x2`.

## Provider pattern

```js
app.registerResourceProvider({
  type: 'plotterExtensions',
  method: 'POST',
  listResources: async () => ({ 'signalk-hourglass': manifest }),
  getResource: async (path) => path === 'signalk-hourglass' ? manifest : null,
  setResource: async () => { throw new Error('Read-only') },
  deleteResource: async () => { throw new Error('Read-only') }
})
```

## Public assets

```js
app.use(
  '/plotterext/signalk-hourglass',
  require('express').static(require('path').join(__dirname, 'public'))
)
```

Declare Express if used directly, bundle assets locally, and ship `public/` in the npm package.

## Iframe bus

```js
import { connectExtension } from 'signalk-plotterext-bus/extension'

const client = await connectExtension({ name: 'hourglass' })
const unsubscribe = await client.signalk.subscribe(
  ['navigation.speedThroughWater'],
  (update) => {
    // Render the relayed value.
  }
)
```

Use `state.get()` and `state.set()` for placement-specific configuration. Listen for `state.changed`, replace subscriptions, and clean up on unload.

An iframe can detect a 1.5-second pointer hold and call `ui.openConfigPanel`; cancel the hold on movement/cancellation and suppress the following tap.

## Scope and testing

This is a screen widget. A geographic map overlay uses `overlays.image` or `overlays.data` and is a separate API.

Test provider discovery, asset access, stop/start, independent placements, state changes, reload, stale values, hold/tap behavior, and cleanup.

Primary sources:

- https://github.com/SignalK/freeboard-sk/blob/d35e4effaeb72fcea2cf94f4193c753a00400d79/docs/api/plotter_extension_provider_plugins.md
- https://github.com/SignalK/freeboard-sk/blob/d35e4effaeb72fcea2cf94f4193c753a00400d79/docs/api/plotter-extensions-api.md
