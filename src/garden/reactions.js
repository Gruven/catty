import { line, group, oval } from '../model.js'
import { DRYER } from './mud.js'

export function reactions(desc, head, eyes, lids, snout, uniforms) {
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
  let last = -10,
    faceUntil = -10,
    vocalUntil = -10,
    energy = 0,
    flinch = 0
  function contact(point, time, mode) {
    last = time
    if (mode === DRYER) uniforms.wind.value.copy(point)
    // Test the impact in the original head coordinates, even while the cat turns.
    const local = point.clone().applyMatrix4(rest)
    const face = local.z > 0.08 && Math.abs(local.x) < 0.72 && local.y > -0.51 && local.y < 0.59
    if (face) faceUntil = time + 0.29
    return face
  }
  function speak(time) {
    vocalUntil = time + 0.6
  }
  function frame(t, dt, height) {
    const active = t - last < 0.14
    const face = t < faceUntil
    const happy = desc.likes && !face
    energy += ((active ? 1 : 0) - energy) * (1 - Math.exp(-dt * 12))
    flinch = face ? 1 : flinch * Math.exp(-dt * 9)
    const wiggle = Math.sin(t * (happy ? 3 : 12))
    const lean = energy * (happy ? 0.065 : -0.071)
    head.position.set(lean, 2.13 + lean * 0.68 - 0.069 * flinch, 1.26 - 0.054 * flinch)
    head.rotation.set(
      0.122 * flinch - lean,
      0.73 + energy * (happy ? 0.085 : 0.19) * wiggle,
      energy * (happy ? 0.15 : 0.074) * Math.sin(t * 5) + flinch * 0.115,
    )
    head.updateMatrix()
    uniforms.headMotion.value.multiplyMatrices(head.matrix, rest)
    uniforms.time.value = t
    uniforms.height.value = height
    uniforms.mood.value = energy * (happy ? 0.42 : 1)
    if (!active) uniforms.wind.value.set(10, 10, 10)
    const blink = Math.min(1, Math.abs((t % 5.2) - 4.8) * 11)
    const shut = flinch > 0.29 || blink < 0.2
    for (const eye of eyes) {
      eye.visible = !shut
      eye.scale.y = blink * (1 - (happy ? 0.48 : 0.12) * energy)
    }
    for (const lid of lids) lid.visible = shut
    snout.position.y = 0.047 * flinch
    snout.scale.y = 1 - 0.23 * flinch
    wrinkles.visible = flinch > 0.33
    mouth.visible = tongue.visible = t < vocalUntil
    mouth.scale.y = 0.035 + 0.027 * Math.abs(Math.sin(t * 9))
  }
  return { contact, frame, speak }
}
