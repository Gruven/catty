import { playVoice, stopVoice, enabled } from '../audio'
import meow from '../sounds/meow.mp3'
import mew from '../sounds/mew.mp3'
import protest from '../sounds/protest.mp3'
import purr from '../sounds/purr.mp3'
import { DRYER } from './mud'

const sounds = { meow, mew, protest, purr }
let last = -10,
  lastFace = -10
export function quiet() {
  stopVoice()
  last = lastFace = -10
}
export function voice(cat, desc, time, mode, face) {
  if (!enabled || time - last < 0.48) return
  if (face && time - lastFace > 3.1) {
    lastFace = time
  } else if (time - last < 4.2) return
  const pleased = !face && (mode === DRYER || desc.likes)
  const sound = pleased ? 'purr' : desc.voice
  if (!pleased) cat.react.speak(time)
  playVoice(sounds[sound], (desc.build === 'bobtail' ? 1.16 : 0.96) + Math.random() * 0.08)
  last = time
}
