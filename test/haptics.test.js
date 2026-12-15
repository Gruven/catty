import test from 'node:test'
import assert from 'node:assert/strict'
import { haptics } from '../src/haptics.js'
import { SPONGE, SHOWER, DRYER, BRUSH } from '../src/care.js'

test('each tool has a distinct pulse, throttled during continuous contact', () => {
  const calls = []
  const motor = haptics({ maxTouchPoints: 1, vibrate: (pattern) => !!calls.push(pattern) })
  assert.ok(motor.supported)
  for (const tool of [SPONGE, SHOWER, DRYER, BRUSH]) {
    const now = tool * 1000
    motor.pulse(tool, now)
    motor.pulse(tool, now + 30)
    assert.equal(calls.length, tool + 1)
  }
  assert.equal(new Set(calls.map((pattern) => JSON.stringify(pattern))).size, 4)
  motor.stop()
  motor.stop()
  assert.equal(calls.length, 5)
  assert.equal(calls.at(-1), 0)
})

test('disabling vibration cancels current feedback and prevents more until enabled', () => {
  const calls = []
  const motor = haptics({ maxTouchPoints: 1, vibrate: (pattern) => !!calls.push(pattern) })
  motor.pulse(SPONGE, 0)
  assert.equal(motor.toggle(), false)
  motor.pulse(SHOWER, 501)
  assert.equal(calls.length, 2)
  assert.equal(calls[1], 0)
  assert.equal(motor.toggle(), true)
  motor.pulse(SHOWER, 900)
  assert.equal(calls.length, 3)
})

test('touch devices without a vibration API, desktops and blocked calls are safe', () => {
  for (const device of [{ maxTouchPoints: 1 }, { maxTouchPoints: 0, vibrate: () => true }]) {
    const motor = haptics(device)
    assert.equal(motor.supported, false)
    assert.equal(motor.toggle(), false)
    motor.pulse(BRUSH, 0)
    motor.stop()
  }
  const blocked = haptics({
    maxTouchPoints: 1,
    vibrate() {
      throw new Error('blocked')
    },
  })
  blocked.pulse(DRYER, 0)
  blocked.stop()
})
