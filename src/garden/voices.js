import { playVoice, stopVoice, enabled } from '../audio'
import dymka from '../sounds/dymka.mp3'
import chester from '../sounds/chester.mp3'
import simba from '../sounds/simba.mp3'
import tosya from '../sounds/tosya.mp3'

// Each file contains six clips of one cat, with identical slot lengths in seconds.
// Keep the same source cat and pitch for every sound in a voice profile.
const profiles = {
  dymka: [dymka, 1],
  chester: [chester, 1],
  simba: [simba, 1],
  tosya: [tosya, 1],
  plyusha: [tosya, 0.89],
  leo: [simba, 0.86],
  zefir: [chester, 0.87],
  luna: [dymka, 1.16],
  finik: [simba, 1.12],
  businka: [tosya, 1.18],
  onyx: [dymka, 0.84],
  sky: [chester, 1.17],
}
const slots = { short: [0, 1], long: [2, 1.5], purr: [5, 2.5] }
const previous = new Map()
let next = 0,
  lastFace = -10
export function quiet() {
  stopVoice()
  next = 0
  lastFace = -10
}
export function voice(cat, desc, time, cue) {
  if (!cue || !enabled) return
  const { sound, face } = cue
  if (time < next && !(face && time - lastFace > 3)) return
  if (face) lastFace = time
  const [offset, duration] = slots[sound]
  const key = desc.voice + sound
  const variant = previous.has(key) ? 1 - previous.get(key) : Math.floor(Math.random() * 2)
  previous.set(key, variant)
  const [recording, rate] = profiles[desc.voice]
  playVoice(recording, offset + variant * duration, duration, sound === 'purr' ? null : cat.react.speak, rate)
  next = time + duration / rate + 1.2 + Math.random() * 0.9
}
