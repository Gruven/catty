import { line, group, oval } from '../model.js'
import { DRYER, SHOWER, JET } from './mud.js'
import { behavior } from './behavior.js'

export function reactions(desc, head, eyes, lids, snout, uniforms) {
  const headY = head.position.y
  const rest = head.matrix.clone().invert()
  const wrinkles = group(head)
  for (const s of [-1, 1]) {
    for (let j = 0; j < 2; j++) {
      const y = -0.034 + 0.044 * j
      line(
        wrinkles,
        '#c08065',
        [
          [s * 0.03, y, 0.592],
          [s * 0.08, y + 0.021, 0.589],
          [s * 0.122, y + 0.012, 0.579],
        ],
        0.009,
        false,
      )
    }
  }
  const mouth = oval(head, '#602632', 0, -0.339, 0.637, 0.067, 0.053, 0.025)
  const tongue = oval(head, '#fa8f95', 0, -0.365, 0.654, 0.044, 0.022, 0.018)
  const choose = behavior(desc.likes)
  const targetPosition = head.position.clone()
  const targetRotation = head.rotation.clone()
  const targetMotion = uniforms.bodyMotion.value.clone()
  let last = -10,
    contactStart = -10,
    faceUntil = -10,
    energy = 0,
    flinch = 0,
    gesture,
    started = -10,
    side = 1,
    lastTool,
    shakeOff = false,
    loudness
  function contact(point, time, mode) {
    if (mode === DRYER) uniforms.wind.value.copy(point)
    // Raycasts use the rest pose, even while the cat turns.
    const local = point.clone().applyMatrix4(rest)
    const face = local.z > 0.08 && Math.abs(local.x) < 0.72 && local.y > -0.51 && local.y < 0.59
    if (face) faceUntil = time + 0.29
    const area = face ? 'face' : point.y < 0.55 ? 'paw' : point.z < -1.42 && point.y > 1.42 ? 'tail' : 'body'
    const fresh = time - last > 0.35
    if (fresh || lastTool !== mode) contactStart = time
    const cue = choose(area, mode, time, fresh)
    if (cue) {
      started = time
      gesture = cue.gesture
      side = Math.abs(point.x) > 0.08 ? Math.sign(point.x) : -side
    }
    lastTool = mode
    shakeOff = (mode === SHOWER || mode === JET) && time - contactStart > 0.65
    last = time
    return cue
  }
  function speak(level) {
    loudness = level
  }
  function finish(time) {
    gesture = 'stretch'
    started = time
    shakeOff = false
  }
  function frame(t, dt, height) {
    const active = t - last < 0.14
    const happy = (desc.likes || lastTool === DRYER) && t >= faceUntil
    energy += ((active ? 1 : 0) - energy) * (1 - Math.exp(-dt * 12))
    flinch = t < faceUntil ? 1 : flinch * Math.exp(-dt * 9)
    if (shakeOff && t - last > 0.36) {
      shakeOff = false
      if (t - last < 0.65 && gesture !== 'shake') {
        gesture = 'shake'
        started = t
      }
    }
    const age = Math.max(0, t - started)
    const slow = ['doze', 'stretch', 'nuzzle'].includes(gesture)
    const duration = slow ? 1.65 : gesture === 'shake' || gesture === 'startle' ? 0.68 : 1.12
    const envelope = Math.sin(Math.PI * Math.min(1, age / duration)) ** 2
    const sway = side * envelope
    const wave = Math.sin(age * 25)
    let pitch = 0,
      yaw = 0,
      roll = 0,
      shift = 0,
      lift = 0,
      flick = 0,
      relax = 0
    switch (gesture) {
      case 'squint':
        pitch = 0.16 * envelope
        roll = -0.23 * sway
        break
      case 'shake':
        yaw = 0.31 * wave * envelope
        roll = 0.17 * Math.cos(age * 25) * envelope
        shift = -0.072 * wave * envelope
        flick = -0.24 * wave * envelope
        relax = envelope
        break
      case 'duck':
        lift = -0.093 * envelope
        yaw = -0.32 * sway
        pitch = 0.18 * envelope
        shift = -0.085 * sway
        break
      case 'peek':
        pitch = 0.36 * envelope
        yaw = 0.19 * sway
        break
      case 'startle':
        lift = 0.115 * envelope
        shift = -0.09 * sway
        flick = 0.31 * sway
        break
      case 'tilt':
        roll = 0.32 * sway
        yaw = 0.12 * sway
        break
      case 'lookBack':
        yaw = 0.55 * envelope
        roll = -0.16 * envelope
        flick = -0.27 * sway
        break
      case 'flick':
        flick = 0.36 * Math.sin(age * 12) * envelope
        shift = -0.066 * sway
        yaw = 0.2 * envelope
        break
      case 'stretch':
        lift = 0.093 * envelope
        pitch = -0.28 * envelope
        relax = 0.84 * envelope
        break
      case 'doze':
        relax = 1.4 * envelope
        pitch = 0.14 * envelope
        lift = -0.05 * envelope
        break
      case 'nuzzle':
        shift = 0.105 * sway
        roll = -0.23 * sway
        pitch = -0.18 * envelope
        relax = 0.65 * envelope
        break
    }
    const lean = energy * (happy ? 0.055 : -0.048)
    // Ease between targets if the stream crosses several areas mid-gesture.
    const blend = 1 - Math.exp(-dt * 32)
    targetPosition.set(shift + lean, headY + lift + lean * 0.68 - 0.069 * flinch, 1.26 - 0.054 * flinch)
    targetRotation.set(
      pitch + 0.122 * flinch - lean,
      0.73 + yaw + energy * 0.046 * Math.sin(t * (happy ? 3 : 8)),
      roll + energy * 0.052 * Math.sin(t * 5) + flinch * 0.115,
    )
    head.position.lerp(targetPosition, blend)
    for (const axis of ['x', 'y', 'z'])
      head.rotation[axis] += (targetRotation[axis] - head.rotation[axis]) * blend
    head.updateMatrix()
    uniforms.headMotion.value.multiplyMatrices(head.matrix, rest)
    uniforms.bodyMotion.value.lerp(targetMotion.set(shift * 0.8, lift * 0.78, flick), blend)
    uniforms.time.value = t
    uniforms.height.value = height
    uniforms.mood.value = energy * (happy ? 0.42 : 1)
    if (!active || lastTool !== DRYER) uniforms.wind.value.set(10, 10, 10)
    const blink = Math.min(1, Math.abs((t % 5.2) - 4.8) * 11)
    const openness = blink * (1 - Math.max(relax, (happy ? 0.38 : 0.12) * energy))
    const shut = flinch > 0.29 || openness < 0.2
    for (const eye of eyes) {
      eye.visible = !shut
      eye.scale.y = Math.max(0, openness)
    }
    for (const lid of lids) lid.visible = shut
    snout.position.y = 0.047 * flinch
    snout.scale.y = 1 - 0.23 * flinch
    wrinkles.visible = flinch > 0.33
    const volume = loudness?.() ?? 0
    if (volume < 0) loudness = null
    mouth.visible = tongue.visible = volume > 0.08
    mouth.scale.y = 0.024 + 0.049 * Math.max(0, volume)
    tongue.position.y = mouth.position.y - mouth.scale.y * 0.55
  }
  return { contact, frame, speak, finish }
}
