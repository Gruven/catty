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

export function mudField(positions, seed = 1) {
  const values = new Uint8Array(stride * d)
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
  const counted = new Uint8Array(values.length)
  let total = 0,
    left = 0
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
        let mud = Math.min(1, Math.max(0, 0.66 + n * 0.84 + grit))
        // Keep eyes, muzzle and inner ears clear.
        if ((z > 1.38 && y > 1.86) || (z > 0.78 && y > 2.65)) mud = 0
        const id = index(i, j, k)
        values[id] = Math.round(255 * mud)
        if (exposed.has(id)) {
          total += values[id]
          counted[id] = 1
        }
      }
  left = total
  function wash(point, radius, power) {
    if (!left || power <= 0) return
    const [x, y, z] = origin.map((a, i) => (a + point[i]) * scale - 0.5)
    const r = radius * scale
    for (let k = Math.max(0, Math.floor(z - r)); k <= Math.min(d - 1, z + r); k++)
      for (let j = Math.max(0, Math.floor(y - r)); j <= Math.min(h - 1, y + r); j++)
        for (let i = Math.max(0, Math.floor(x - r)); i <= Math.min(w - 1, x + r); i++) {
          const id = index(i, j, k)
          if (!values[id]) continue
          const f = 1 - ((x - i) ** 2 + (y - j) ** 2 + (z - k) ** 2) / (r * r)
          if (f <= 0) continue
          const delta = Math.min(values[id], Math.ceil(power * 255 * Math.min(1, f * 1.65)))
          values[id] -= delta
          if (counted[id]) left -= delta
        }
    // A little runoff clears the last flecks between the legs and toes.
    if (left <= total * 0.055) {
      left = 0
      values.fill(0)
    }
  }
  const initial = values.slice()
  function reset() {
    values.set(initial)
    left = total
  }
  return {
    values,
    wash,
    reset,
    get percent() {
      return left ? Math.max(left < total ? 1 : 0, Math.floor((100 * (total - left)) / (0.945 * total))) : 100
    },
  }
}
