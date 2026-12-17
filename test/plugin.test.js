const test = require('node:test')
const assert = require('node:assert/strict')
const createPlugin = require('../index')

test('start -> stop -> start lifecycle succeeds', () => {
  const status = []
  const app = {
    setPluginStatus: (message) => status.push(message)
  }

  const plugin = createPlugin(app)
  plugin.start({})
  assert.equal(plugin.id, 'signalk-hourglass')
  assert.doesNotThrow(() => plugin.stop())
  assert.doesNotThrow(() => plugin.start({}))
  assert.equal(status.at(-1), 'Hourglass infrastructure ready')
})
