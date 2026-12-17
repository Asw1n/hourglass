module.exports = (app) => {
  let running = false

  const plugin = {
    id: 'signalk-hourglass',
    name: 'Hourglass',
    description: 'Provides an hourglass widget for Freeboard.',

    schema: () => ({
      type: 'object',
      properties: {}
    }),

    start: (settings) => {
      running = true
      app.setPluginStatus('Hourglass infrastructure ready')
    },

    stop: () => {
      running = false
      app.setPluginStatus('Stopped')
      return Promise.resolve()
    },

    registerWithRouter: (router) => {
      router.get('/status', (req, res) => {
        res.json({
          running,
          widget: 'hourglass'
        })
      })
    },

    getOpenApi: () => require('./openApi.json')
  }

  return plugin
}
