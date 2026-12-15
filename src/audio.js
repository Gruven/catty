import sponge from './sounds/sponge.mp3?inline'
import shower from './sounds/shower.mp3?inline'
import dryer from './sounds/dryer.mp3?inline'
import brush from './sounds/brush.mp3?inline'
import { SPONGE, DRYER, BRUSH } from './care'

const clips = [sponge, shower, dryer, brush]
let context, output, buffers, active
export let enabled = true

// Unlock audio from a gesture, including a first touch that starts on the cat.
export function prepareAudio() {
  if (!enabled || !window.AudioContext) return
  if (!context) {
    try {
      context = new AudioContext()
      output = context.createGain()
      output.connect(context.destination)
      buffers = clips.map(async (url) => {
        try {
          const response = await fetch(url)
          return await context.decodeAudioData(await response.arrayBuffer())
        } catch {
          return null
        }
      })
    } catch {
      return
    }
  }
  if (context.state === 'suspended' || context.state === 'interrupted') context.resume().catch(() => {})
}

export function toggle() {
  enabled = !enabled
  if (!enabled) {
    stopToolSound()
    stopVoice()
  }
  if (output) output.gain.setTargetAtTime(enabled ? 1 : 0, context.currentTime, 0.006)
  if (enabled) tone(689, 0.109)
}

export function playToolSound(tool) {
  if (!enabled || !buffers || active?.tool === tool) return
  stopToolSound()
  const voice = { tool }
  active = voice
  buffers[tool].then((buffer) => startLoop(voice, buffer))
}

function startLoop(voice, buffer) {
  // A fast tap, a tool change or a mute can precede the first decode.
  if (!buffer || active !== voice) return

  const { tool } = voice
  const source = context.createBufferSource()
  const gain = context.createGain()
  const now = context.currentTime
  source.buffer = buffer
  source.loop = true
  if (tool === DRYER) {
    source.playbackRate.setValueAtTime(0.66, now)
    source.playbackRate.setTargetAtTime(1, now, 0.065)
  } else if (tool === SPONGE || tool === BRUSH) {
    source.playbackRate.value = 0.94 + Math.random() * 0.12
  }
  gain.gain.value = 0
  gain.gain.setTargetAtTime(tool === DRYER ? 0.29 : 0.4, now, 0.012)
  source.connect(gain).connect(output)
  // The brush loop has six evenly spaced strokes. Always start on a stroke.
  const offset =
    tool === BRUSH ? Math.floor(Math.random() * 6) * (buffer.duration / 6) : Math.random() * buffer.duration
  source.start(now, offset)
  Object.assign(voice, { source, gain, now })
}

export function stopToolSound() {
  const voice = active
  active = null
  if (!voice?.source) return
  const { source, gain, tool, now } = voice
  const end = Math.max(context.currentTime, now + 0.045)
  if (tool === DRYER) source.playbackRate.setTargetAtTime(0.48, end, 0.083)
  gain.gain.setTargetAtTime(0, end, tool === DRYER ? 0.045 : 0.022)
  source.stop(end + 0.23)
}

export function tone(freq, duration, delay = 0, to = freq * 1.15) {
  if (!enabled) return
  prepareAudio()
  if (!output) return
  const when = context.currentTime + delay
  const src = context.createOscillator(),
    gain = context.createGain()
  src.frequency.setValueAtTime(freq, when)
  src.frequency.exponentialRampToValueAtTime(to, when + duration * 0.71)
  gain.gain.setValueAtTime(0.0001, when)
  gain.gain.exponentialRampToValueAtTime(0.063, when + 0.014)
  gain.gain.exponentialRampToValueAtTime(0.0001, when + duration)
  src.connect(gain)
  gain.connect(output)
  src.start(when)
  src.stop(when + duration + 0.01)
}
export function chime(win) {
  const notes = win ? [523, 659, 784, 1046, 1318] : [716, 941]
  notes.forEach((f, i) => tone(f, 0.315, i * 0.102, f))
}

// Voices have their own channel so that the water can continue under a meow.
const voices = new Map()
let speaking
export function stopVoice() {
  if (speaking?.source) {
    const now = context.currentTime
    speaking.gain.gain.setTargetAtTime(0, now, 0.019)
    speaking.source.stop(now + 0.1)
  }
  speaking = null
}
export async function playVoice(url, offset, duration, speak, rate = 1) {
  if (!enabled) return
  prepareAudio()
  if (!output) return
  stopVoice()
  const token = {}
  speaking = token
  if (!voices.has(url)) {
    voices.set(
      url,
      fetch(url)
        .then((r) => r.arrayBuffer())
        .then((data) => context.decodeAudioData(data))
        .catch(() => null),
    )
  }
  const buffer = await voices.get(url)
  if (!enabled || !buffer || token !== speaking) return
  const source = context.createBufferSource(),
    gain = context.createGain()
  source.buffer = buffer
  source.playbackRate.value = rate
  gain.gain.value = 0.39
  source.connect(gain).connect(output)
  const start = context.currentTime
  source.start(start, offset, duration)
  Object.assign(token, { source, gain })
  if (speak) {
    // Animate the jaw from the actual meow, including pauses between syllables.
    const samples = buffer.getChannelData(0)
    const windowSize = Math.round(buffer.sampleRate * 0.045)
    speak(() => {
      const elapsed = (context.currentTime - start) * rate
      if (token !== speaking || elapsed >= duration) return -1
      const first = Math.floor((offset + elapsed) * buffer.sampleRate)
      const end = Math.min(samples.length, first + windowSize)
      let power = 0
      for (let i = first; i < end; i += 4) power += samples[i] ** 2
      return Math.min(1, Math.sqrt((4 * power) / windowSize) * 5)
    })
  }
  source.onended = () => {
    if (speaking === token) speaking = null
  }
}
