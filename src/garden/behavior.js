import { FOAM, JET, DRYER } from './mud.js'

// Pick a new gesture even when the stream stays on the same spot.
function choices(likes, zone, tool) {
  if (zone === 'face') return ['squint', 'shake', 'duck']
  if (zone === 'paw') return ['peek', 'startle', 'tilt']
  if (zone === 'tail') return ['lookBack', 'flick', 'startle']
  if (tool === DRYER) return ['stretch', 'doze', 'nuzzle', 'tilt']
  if (tool === FOAM) return likes ? ['tilt', 'nuzzle', 'stretch'] : ['peek', 'tilt', 'duck']
  if (tool === JET) return likes ? ['flick', 'tilt', 'nuzzle'] : ['startle', 'duck', 'shake']
  return likes ? ['doze', 'stretch', 'nuzzle', 'tilt'] : ['duck', 'lookBack', 'shake', 'startle']
}

export function behavior(likes, random = Math.random) {
  let previous,
    zone,
    tool,
    next = 0,
    start = -10
  return (area, mode, time, fresh) => {
    const changed = area !== zone || mode !== tool || fresh
    const face = area === 'face'
    if (time < next && (!changed || (time - start < 0.55 && !face))) return
    const options = choices(likes, area, mode).filter((g) => g !== previous)
    const gesture = options[Math.floor(random() * options.length)]
    previous = gesture
    tool = mode
    zone = area
    start = time
    next = time + 1.65 + random() * 1.1
    let sound = 'short'
    if (face) sound = gesture === 'squint' ? 'short' : 'long'
    else if (['doze', 'stretch', 'nuzzle'].includes(gesture)) sound = 'purr'
    else if (['duck', 'shake', 'lookBack'].includes(gesture)) sound = 'long'
    return { gesture, sound, face }
  }
}
