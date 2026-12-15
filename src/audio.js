let context
export let enabled = true
export function toggle() {
  enabled = !enabled
  if (enabled) tone(689, 0.109)
}
export function tone(freq, duration, delay = 0, to = freq * 1.15) {
  if (!enabled || !window.AudioContext) return
  context ??= new AudioContext()
  if (context.state === 'suspended') context.resume()
  const when = context.currentTime + delay
  const src = context.createOscillator(),
    gain = context.createGain()
  src.frequency.setValueAtTime(freq, when)
  src.frequency.exponentialRampToValueAtTime(to, when + duration * 0.71)
  gain.gain.setValueAtTime(0.0001, when)
  gain.gain.exponentialRampToValueAtTime(0.063, when + 0.014)
  gain.gain.exponentialRampToValueAtTime(0.0001, when + duration)
  src.connect(gain)
  gain.connect(context.destination)
  src.start(when)
  src.stop(when + duration + 0.01)
}
export function chime(win) {
  const notes = win ? [523, 659, 784, 1046, 1318] : [716, 941]
  notes.forEach((f, i) => tone(f, 0.315, i * 0.102, f))
}
