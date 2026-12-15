// The same 3D field is sampled on the skin and on individual hairs.
// Grid coordinates cover the cat in model space, independent of the camera.
export const size = [48, 72, 96]
export const origin = [1.5, 0.25, 3.25]
export const scale = 16
const [w, h, d] = size
const stride = w * h
function index(x, y, z) {
  return x + y * w + z * stride
}

export const FOAM = 0,
  JET = 1,
  SHOWER = 2,
  DRYER = 3,
  TURN = 4
export const tools = [
  { radius: 0.79, rate: 6 },
  { radius: 0.424, rate: 5.7 },
  { radius: 0.69, rate: 2.45 },
  { radius: 0.84, rate: 3.8 },
]
export function mudField(positions, seed = 1, random = Math.random) {
  // Keep the remaining dirt in float precision so 1/10 speed doesn't
  // round to zero (or a whole byte) on high refresh rate displays.
  const baseline = new Uint8Array(stride * d)
  const spread = new Uint8Array(baseline.length)
  const remaining = new Float32Array(baseline.length)
  const values = new Uint8Array(4 * baseline.length)
  const exposed = new Set()
  const views = Array.from({ length: 5 }, () => new Map())
  // Count outer surface cells once. Internal joins and soles do not count.
  for (let i = 0; i < positions.length; i += 3) {
    const [x, y, z] = origin.map((a, j) => Math.floor((a + positions[i + j]) * scale))
    if (y < 6 || y >= h || x < 0 || x >= w || z < 0 || z >= d) continue
    const id = index(x, y, z)
    const depths = [x, -x, z, -z, y],
      keys = [y + z * h, y + z * h, x + y * w, x + y * w, x + z * w]
    views.forEach((v, k) => {
      if (!v.has(keys[k]) || depths[k] > v.get(keys[k]).depth) v.set(keys[k], { depth: depths[k], id })
    })
  }
  for (const v of views) for (const cell of v.values()) exposed.add(cell.id)
  const counted = new Uint8Array(baseline.length)
  let total = 0,
    left = 0,
    bubbles = 0,
    moisture = 0
  for (let k = 0; k < d; k++)
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        const x = (i + 0.5) / scale - origin[0],
          y = (j + 0.5) / scale - origin[1],
          z = (k + 0.5) / scale - origin[2]
        const n =
          Math.sin(6 * x + 2 * y + seed) * Math.cos(5 * y - 3 * z) +
          0.61 * Math.sin(z * 8 + 3 * x + seed) * Math.sin(7 * y + x)
        const grit = 0.32 * Math.sin(x * 17 + y * 21 - z * 3) + 0.21 * Math.sin(y * 31 + z * 25 + x * 5)
        const mud = Math.min(1, Math.max(0, 0.66 + n * 0.84 + grit))
        const id = index(i, j, k)
        const face = (z > 1.38 && y > 1.86) || (z > 0.78 && y > 2.65)
        if (!face) baseline[id] = Math.round(255 * mud)
        // Grow patches across the coat rather than tinting every clean spot at once.
        const wave = 0.5 + 0.24 * Math.cos(4 * x - 3 * z + seed) + 0.26 * Math.sin(6 * y + z + 2 * x)
        spread[id] = Math.round(255 * (face ? 0.52 + 0.48 * wave : wave))
      }
  // Reserve at least 5% of the actual surface. Capping the wave amplitude
  // alone would still allow a thin layer of mud over every single hair.
  const clean = []
  for (const id of exposed) {
    counted[id] = 1
    if (!baseline[id]) clean.push(spread[id])
  }
  clean.sort((a, b) => a - b)
  const limit = clean[clean.length - Math.ceil(exposed.size * 0.05)] ?? 0
  let covered = 0
  const capacity = 255 * exposed.size
  function reset() {
    const level = Math.min(1, Math.floor(random() * 101) / 100)
    const threshold = level * limit
    covered = 0
    total = moisture = bubbles = 0
    values.fill(0)
    for (let id = 0; id < baseline.length; id++) {
      const amount = baseline[id] ? level : Math.min(1, Math.max(0, (threshold - spread[id]) / 16))
      const load = Math.round(baseline[id] + (255 - baseline[id]) * amount)
      remaining[id] = values[id * 4] = load
      if (counted[id] && load) {
        total += load
        covered++
      }
    }
    left = total
  }
  reset()
  function clear(channel) {
    for (let i = channel; i < values.length; i += 4) values[i] = 0
  }
  function apply(point, mode, seconds) {
    if (seconds <= 0 || !tools[mode] || (!left && !bubbles && !moisture)) return
    const { radius, rate } = tools[mode]
    const [x, y, z] = origin.map((a, i) => (a + point[i]) * scale - 0.5)
    const r = radius * scale
    const rinsing = mode === JET || mode === SHOWER
    const before = moisture
    for (let k = Math.max(0, Math.floor(z - r)); k <= Math.min(d - 1, z + r); k++)
      for (let j = Math.max(0, Math.floor(y - r)); j <= Math.min(h - 1, y + r); j++)
        for (let i = Math.max(0, Math.floor(x - r)); i <= Math.min(w - 1, x + r); i++) {
          const id = index(i, j, k),
            offset = id * 4
          const f = 1 - ((x - i) ** 2 + (y - j) ** 2 + (z - k) ** 2) / (r * r)
          if (f <= 0) continue
          const power = 255 * seconds * rate * Math.min(1, f * 1.65)
          const dirt = remaining[id],
            suds = values[offset + 1],
            wet = values[offset + 2]
          if (mode === FOAM) {
            values[offset + 1] = Math.min(255, suds + Math.ceil(power))
          } else if (rinsing) {
            remaining[id] = Math.max(0, dirt - power * (suds ? 1 : 0.1))
            values[offset] = Math.round(remaining[id])
            // Keep a film of soap until the last of the treated dirt is lifted.
            if (suds) values[offset + 1] = Math.max(remaining[id] > 0 ? 1 : 0, suds - Math.ceil(power))
            values[offset + 2] = Math.min(255, wet + Math.ceil(power * 2))
          } else {
            values[offset + 2] = Math.max(0, wet - Math.ceil(power))
          }
          if (counted[id]) {
            left += remaining[id] - dirt
            bubbles += values[offset + 1] - suds
            moisture += values[offset + 2] - wet
          }
        }
    // Clear residual flecks around toes and between limbs at the end of each pass.
    if (rinsing && left !== 0 && left <= total * 0.055) {
      left = 0
      remaining.fill(0)
      clear(0)
    }
    if (rinsing && !left && bubbles && bubbles <= capacity * 0.018) {
      bubbles = 0
      clear(1)
    }
    if (mode === DRYER && before > moisture && moisture <= capacity * 0.042) {
      moisture = 0
      clear(2)
    }
  }
  return {
    values,
    apply,
    reset,
    get initialCoverage() {
      return covered / exposed.size
    },
    get percent() {
      return left ? Math.max(left < total ? 1 : 0, Math.floor((100 * (total - left)) / (0.945 * total))) : 100
    },
    get foam() {
      return Math.ceil((100 * bubbles) / capacity)
    },
    get wet() {
      return Math.ceil((100 * moisture) / capacity)
    },
    get done() {
      return !left && !bubbles && !moisture
    },
  }
}
