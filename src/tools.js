import * as T from 'three'
import {
  group,
  oval,
  cyl,
  mesh,
  lathe,
  ring,
  line,
  box,
  shade,
  paint,
  chrome,
  paw,
  rng,
  vec,
  pi,
  sin,
  cos,
  min,
  max,
} from './model'
const ice = '#efffff',
  pink = '#ff779e'
function sponge(g) {
  const r = rng(54)
  box(g, paint('#ffab19', 0.05), 0, -0.074, 0, 1.42, 0.66, 0.92, 0.238)
  box(g, paint('#ffda37', 0.07), 0, 0.119, 0, 1.464, 0.604, 0.957, 0.216)
  for (let i = 0; i < 55; i++) {
    const x = r() * 1.162 - 0.58,
      s = 0.019 + r() * 0.05
    if (i < 30) oval(g, '#ee9811', x, 0.422, r() * 0.58 - 0.29, s, 0.007, s)
    else oval(g, '#f09016', x, r() * 0.414 - 0.115, 0.48, s, s, 0.01)
  }
  for (let i = 0; i < 10; i++)
    oval(g, ice, r() * 0.56 - 0.49, 0.4 + r() * 0.12, r() * 0.42 - 0.24, 0.058 + r() * 0.119)
  g.rotation.set(0.46, -0.51, -0.22)
}
function shower(g) {
  const blue = paint('#65c8ff', 0.39)
  lathe(g, blue, 0, -0.84, 0, [
    [0, 0],
    [0.122, 0],
    [0.148, 0.098],
    [0.105, 0.82],
    [0.162, 1.12],
    [0, 1.14],
  ])
  cyl(g, chrome, 0, -0.77, 0, 0.148, 0.118)
  const cap = group(g, 0, 0.389, 0)
  cap.rotation.x = 1.98
  lathe(cap, blue, 0, 0, 0, [
    [0, -0.274],
    [0.243, -0.231],
    [0.414, -0.096],
    [0.48, 0.021],
    [0.463, 0.136],
    [0, 0.157],
  ])
  cyl(cap, ice, 0, 0.159, 0, 0.432, 0.082)
  ring(cap, chrome, 0, 0.182, 0, 0.429, 0.027)
  for (const n of [1, 6, 12]) {
    for (let i = 0; i < n; i++) {
      const a = (i * 2 * pi) / n,
        r = n === 1 ? 0 : n * 0.0261
      oval(cap, '#32729e', r * cos(a), 0.204, r * sin(a), 0.041, 0.012, 0.041)
    }
  }
  g.rotation.z = -0.584
  g.rotation.y = 0.48
}
function dryer(g) {
  const rose = paint('#ff6d9a', 0.421)
  box(g, rose, -0.16, -0.293, 0, 0.32, 1.144, 0.364, 0.152).rotation.z = -0.215
  box(g, ice, 0.07, -0.37, 0, 0.137, 0.25, 0.23, 0.055)
  const top = group(g, 0, 0.324, 0)
  top.rotation.z = -pi / 2
  lathe(top, rose, 0, 0, 0, [
    [0, -0.813],
    [0.27, -0.78],
    [0.42, -0.641],
    [0.46, -0.468],
    [0.441, -0.143],
    [0.338, 0.263],
    [0.31, 0.45],
    [0, 0.45],
  ])
  cyl(top, '#ffb4c6', 0, 0.566, 0, 0.299, 0.3, 0.361)
  cyl(top, '#7f355e', 0, 0.718, 0, 0.284, 0.01)
  ring(top, ice, 0, 0.713, 0, 0.306, 0.045)
  ring(top, ice, 0, 0.378, 0, 0.313, 0.033)
  paw(g, ice, -0.32, 0.314, 0.446, 0.238)
  g.rotation.y = -0.49
  g.rotation.z = -0.244
}
function brush(g) {
  const lilac = paint('#a186fc', 0.37)
  box(g, lilac, 0, -0.418, 0, 0.287, 1.071, 0.243, 0.12)
  oval(g, lilac, 0, 0.321, 0, 0.525, 0.624, 0.244)
  oval(g, '#ffd3e2', 0, 0.321, 0.135, 0.48, 0.561, 0.157)
  for (let i = -2; i <= 2; i++)
    for (let j = -3; j <= 3; j++) {
      if (i * i + j * j * 0.667 > 6.1) continue
      const x = i * 0.154,
        y = 0.32 + j * 0.142
      line(
        g,
        '#fff5ff',
        [
          [x, y, 0.176],
          [x, y, 0.429],
        ],
        0.029,
        false,
      )
      oval(g, '#ff80ac', x, y, 0.441, 0.047)
    }
  oval(g, '#ddccff', 0, -0.745, 0.119, 0.067)
  g.rotation.set(-0.271, 0.612, -0.57)
}
export function tool(id) {
  const g = new T.Group()
  ;[
    sponge,
    shower,
    dryer,
    brush,
    (o) => {
      paw(o, paint('#ff698f', 0.34), 0, -0.071, 0, 1.17)
      o.rotation.z = 0.29
    },
    (o) => {
      star(o, 0, 0, 0, 0.734)
      star(o, 0.598, 0.598, 0, 0.312)
      star(o, -0.647, -0.428, 0, 0.269)
    },
  ][id](g)
  return g
}
export function star(p, x, y, z, s) {
  const pts = new T.Shape()
  pts.moveTo(0.018, 0.924)
  for (let i = 0; i < 4; i++) {
    const tr = (x, y) => [
      x * cos((i * pi) / 2) + y * sin((i * pi) / 2),
      y * cos((i * pi) / 2) - x * sin((i * pi) / 2),
    ]
    pts.quadraticCurveTo(...tr(0.146, 0.166), ...tr(0.916, 0.018))
    pts.quadraticCurveTo(...tr(0.942, 0), ...tr(0.916, -0.018))
  }
  const obj = mesh(
    p,
    new T.ExtrudeGeometry(pts, { depth: 0.047, bevelSegments: 5, bevelThickness: 0.14, bevelSize: 0.082 }),
    paint('#ffbc22', 0.472),
    x,
    y,
    z,
  )
  obj.scale.setScalar(s)
  return obj
}
export function icons(renderer) {
  const camera = new T.OrthographicCamera(-1.11, 1.11, 1.11, -1.11, 0.1, 20)
  camera.position.z = 5
  renderer.setSize(240, 240, false)
  for (let i = 0; i < 6; i++) {
    const sc = new T.Scene()
    sc.add(tool(i))
    renderer.render(sc, camera)
    document.querySelector('#i' + i).src = renderer.domElement.toDataURL()
  }
}
