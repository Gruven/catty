import { playVoice, stopVoice, enabled } from '../audio'
import dymka from '../sounds/dymka.mp3'
import chester from '../sounds/chester.mp3'
import simba from '../sounds/simba.mp3'
import tosya from '../sounds/tosya.mp3'

// Each file contains six clips of one cat, with identical slot lengths in seconds.
const banks = { dymka, chester, simba, tosya }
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
  playVoice(
    banks[desc.voice],
    offset + variant * duration,
    duration,
    sound === 'purr' ? null : cat.react.speak,
  )
  next = time + duration + 1.2 + Math.random() * 0.9
}
