import { SPONGE, SHOWER, DRYER, BRUSH } from './care.js'

// Durations and minimum intervals in milliseconds. Use short pulses so a
// delayed frame can never leave the motor running.
const pulses = {
  [SPONGE]: { pattern: [14, 42, 9], interval: 330 },
  [SHOWER]: { pattern: 8, interval: 205 },
  [DRYER]: { pattern: 26, interval: 155 },
  [BRUSH]: { pattern: [9, 26, 9, 26, 9], interval: 475 },
}

export function haptics(device) {
  const supported = device.maxTouchPoints > 0 && typeof device.vibrate === 'function'
  let enabled = supported
  let next = 0
  let vibrating = false

  function vibrate(pattern) {
    try {
      return device.vibrate(pattern)
    } catch {
      return false
    }
  }
  function stop() {
    if (vibrating) vibrate(0)
    vibrating = false
  }
  return {
    supported,
    toggle() {
      enabled = !enabled && supported
      if (!enabled) stop()
      return enabled
    },
    pulse(tool, now) {
      if (!enabled || now < next || device.userActivation?.hasBeenActive === false) return
      const { pattern, interval } = pulses[tool]
      vibrating = vibrate(pattern)
      next = now + interval
    },
    stop,
  }
}
