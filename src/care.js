export const SPONGE = 0,
  SHOWER = 1,
  DRYER = 2,
  BRUSH = 3
const effortPerPass = 2

export function startRound(spots) {
  return {
    tool: SPONGE,
    tasks: [SPONGE, SHOWER, DRYER, BRUSH].map(() => ({
      values: spots.map(() => 0),
      fraction: 0,
    })),
    done: false,
  }
}

export function onCat(x, y) {
  return (x / 2.63) ** 2 + ((y - 1.027) / 2.07) ** 2 < 1 || (Math.abs(x) < 1.86 && y < 0.24 && y > -1.987)
}

// Each spot advances independently. -1 means it is completely clean.
export function nextTool(round, i) {
  return round.tasks.findIndex((task) => task.values[i] < 1)
}

export function nearestSpot(spots, x, y) {
  let index = -1,
    nearest = Infinity
  spots.forEach(([a, b, r], i) => {
    const dist = Math.hypot(x - a, y - b - 1.031)
    if (dist <= r + 0.583 && dist < nearest) {
      nearest = dist
      index = i
    }
  })
  return index
}

export function applyTool(round, spots, x, y, effort) {
  const { tool, tasks } = round
  const task = tasks[tool]
  if (task.fraction === 1) return false
  // The old brush pass covered the entire cat. Split its budget across spots.
  const rate = tool === BRUSH ? 0.146 * spots.length : 1
  const amount = (effort * rate) / effortPerPass
  let changed = false
  spots.forEach(([a, b, r], i) => {
    if (nextTool(round, i) !== tool) return
    const dist = Math.hypot(x - a, y - b - 1.031)
    if (dist > r + 0.583) return
    const weight = Math.min(1, (r + 0.723 - dist) * 2)
    const value = task.values[i] + amount * weight
    task.values[i] = value >= 1 - 1e-10 ? 1 : value
    changed = true
  })
  if (!changed) return false
  task.fraction = task.values.reduce((sum, v) => sum + v, 0) / spots.length
  round.done = tasks[BRUSH].fraction === 1
  return true
}

export function foam(round, i) {
  return round.tasks[SPONGE].values[i] * (1 - round.tasks[SHOWER].values[i])
}

export function water(round, i) {
  return round.tasks[SHOWER].values[i] * (1 - round.tasks[DRYER].values[i])
}

// While the arrows are highlighted, navigate directly to an unfinished cat.
export function catNavigation(rounds, id) {
  const clean = rounds.filter((round) => round.done).length
  const finished = clean === rounds.length
  const highlight = rounds[id].done && !finished
  function neighbor(direction) {
    let candidate = id
    do {
      candidate = (candidate + direction + rounds.length) % rounds.length
    } while (highlight && rounds[candidate].done)
    return candidate
  }
  return { clean, finished, highlight, previous: neighbor(-1), next: neighbor(1) }
}
