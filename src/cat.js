import * as T from 'three'
import {
  group,
  oval,
  mesh,
  line,
  shade,
  paint,
  vec,
  rng,
  pi,
  sin,
  cos,
  min,
  max,
  abs,
  pow,
  sqrt,
  rgb,
} from './model.js'

export const cats = [
  { name: 'Персик', coat: '#ffab44', stripe: '#db621d', light: '#fff5da', eye: '#b96824' },
  { name: 'Луна', coat: '#999ab4', stripe: '#49435c', light: '#fffaf3', eye: '#3fadaa' },
  { name: 'Плюша', pattern: 'calico', coat: '#fff3df', stripe: '#744339', light: '#fff7ed', eye: '#4b95d8' },
  {
    name: 'Феликс',
    pattern: 'tuxedo',
    coat: '#383644',
    stripe: '#252231',
    light: '#fffaf2',
    eye: '#8fda63',
    nose: '#ee8880',
  },
  {
    name: 'Ириска',
    pattern: 'point',
    coat: '#ffe3bd',
    stripe: '#694039',
    light: '#ffefd8',
    eye: '#55cdfc',
    nose: '#a3424e',
    ears: 1.07,
  },
  {
    name: 'Снежок',
    pattern: 'snow',
    coat: '#fffaff',
    stripe: '#d3d9ee',
    light: '#ffffff',
    eye: '#539ee5',
    rightEye: '#eca223',
    fluff: 1.45,
    ears: 0.91,
  },
  {
    name: 'Кекс',
    pattern: 'bengal',
    coat: '#e49651',
    stripe: '#72351e',
    light: '#ffe3b5',
    eye: '#a3c548',
    ears: 0.95,
  },
  {
    name: 'Маруся',
    pattern: 'heart',
    coat: '#fdf1df',
    stripe: '#726278',
    light: '#fffaf3',
    eye: '#52c9a5',
    fluff: 1.21,
  },
  {
    name: 'Тимоша',
    pattern: 'tortoise',
    coat: '#493239',
    stripe: '#f49740',
    light: '#ffedca',
    eye: '#adcb43',
    ears: 1.04,
    fluff: 1.15,
  },
  {
    name: 'Зефир',
    pattern: 'ragdoll',
    coat: '#fff8e9',
    stripe: '#9294ae',
    light: '#fffaff',
    eye: '#5ebaff',
    ears: 0.92,
    fluff: 1.54,
    eyeWidth: 0.51,
  },
  {
    name: 'Тучка',
    pattern: 'moon',
    coat: '#484f70',
    stripe: '#2c314b',
    light: '#ebeeff',
    eye: '#ffb736',
    ears: 1.04,
    nose: '#d28395',
  },
  {
    name: 'Пончик',
    pattern: 'honey',
    coat: '#ffd37c',
    stripe: '#b85b29',
    light: '#fff1d2',
    eye: '#9e5323',
    ears: 0.9,
    fluff: 1.36,
    eyeWidth: 0.52,
  },
  {
    name: 'Бусинка',
    pattern: 'pastel',
    coat: '#fffaf3',
    stripe: '#a0a9c5',
    light: '#fff8f1',
    eye: '#58c3eb',
    rightEye: '#7dc885',
    fluff: 1.19,
  },
  {
    name: 'Рыжик',
    pattern: 'fox',
    coat: '#f16a2a',
    stripe: '#9a3823',
    light: '#fff4db',
    eye: '#58b978',
    ears: 1.09,
    nose: '#923e3b',
  },
  {
    name: 'Мята',
    pattern: 'silver',
    coat: '#a3c4c6',
    stripe: '#466473',
    light: '#ebfffa',
    eye: '#44dfb5',
    ears: 0.92,
    fluff: 1.42,
  },
  {
    name: 'Барсик',
    pattern: 'domino',
    coat: '#fffdf8',
    stripe: '#33303a',
    light: '#fff9f5',
    eye: '#ebb84b',
    eyeWidth: 0.498,
  },
  {
    name: 'Корица',
    pattern: 'marble',
    coat: '#c67c54',
    stripe: '#6a352d',
    light: '#ffe9ca',
    eye: '#87da8d',
    ears: 1.05,
    fluff: 1.24,
  },
  {
    name: 'Пиксель',
    pattern: 'split',
    coat: '#303344',
    stripe: '#ff9d38',
    light: '#fff5e0',
    eye: '#ffa639',
    rightEye: '#54bff3',
    ears: 1.03,
    fluff: 1.17,
  },
  {
    name: 'Байтик',
    pattern: 'pixelHeart',
    coat: '#485572',
    stripe: '#25293f',
    light: '#f3fbff',
    eye: '#46e3ea',
    ears: 1.07,
    nose: '#de768a',
  },
  {
    name: 'Кнопа',
    pattern: 'daisy',
    coat: '#ffdeae',
    stripe: '#bd6848',
    light: '#fffaf0',
    eye: '#88cc64',
    ears: 0.91,
    fluff: 1.46,
    eyeWidth: 0.515,
    nose: '#c35960',
  },
]
export const spots = [
  [-1.28, 0.86, 0.37],
  [0.52, 1.08, 0.32],
  [1.89, -0.27, 0.31],
  [-1.57, -0.72, 0.27],
  [0.78, -1.13, 0.185],
  [0.02, -2.14, 0.28],
]
// Store the irregular outline and the spot index once, in local fur coordinates.
function mudMap() {
  const size = 1024,
    map = new Uint8Array(size * size * 4),
    rand = rng(754)
  const grain = Array.from({ length: 16384 }, () => rand())
  const noise = (x, y) => {
    const a = Math.floor(x),
      b = Math.floor(y),
      f = smooth(0, 1, x - a),
      g = smooth(0, 1, y - b)
    const k = a + 128 * b
    return (
      ((1 - f) * grain[k] + f * grain[k + 1]) * (1 - g) + ((1 - f) * grain[k + 128] + f * grain[k + 129]) * g
    )
  }
  spots.forEach(([cx, cy, r], id) => {
    const x0 = Math.floor(((cx + 3) * size) / 6),
      y0 = Math.floor(((cy + 3) * size) / 6)
    const rad = Math.ceil((2 * r * size) / 6)
    for (let j = y0 - rad; j <= y0 + rad; j++)
      for (let i = x0 - rad; i <= x0 + rad; i++) {
        const k = (i + j * size) * 4,
          x = (i * 6) / size,
          y = (j * 6) / size
        const v = (y - 3 - cy) / r,
          u = (x - 3 - cx) / r + v * 0.26
        const n = noise(x * 8, y * 8) - 0.5
        const d = min(
          Math.hypot(u * 0.89, v * 1.15) + n * 0.54 + 0.24 * noise(x * 17, y * 17),
          Math.hypot(u - 1.34, v - 0.33) * 4.3,
          Math.hypot(u + 0.87, v + 0.86) * 5.2,
          Math.hypot(u + 1.47, v - 0.28) * 6,
          Math.hypot(u - 0.5, v + 1.03) * 7,
        )
        if (d > 1.16) continue
        map[k] = Math.round((255 * max(0, d)) / 1.16)
        map[k + 1] = id * 40
        map[k + 2] = Math.round((n + 0.5) * 255)
        map[k + 3] = 255
      }
  })
  const tex = new T.DataTexture(map, size, size)
  tex.needsUpdate = true
  return tex
}
const mud = mudMap()
const dirtHeader = `
 uniform sampler2D dirt;
 uniform float left[6],wet;
`
const dirtShader = `
 vec4 m=texture2D(dirt,point/6.+.5);
 float amount=left[int(m.g*6.375+.5)];
 float mask=1.-smoothstep(.82,1.04,m.r*1.16+.61*(1.-amount));
 float edge = 4.*mask*(1.-mask)*m.a*amount;
 col=mix(col, vec3(1.,.79,.52), .42*edge);
 col=mix(col,vec3(.503,.303,.179)+(m.b-.5)*.13,mask*m.a*sqrt(amount));
 col*=1.-.14*wet;
`
function smooth(a, b, t) {
  t = min(1, max(0, (t - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const cream = rgb('#ffc998')
const blush = rgb('#ff837d')
const moonlight = rgb('#fff2bc')
const pollen = rgb('#ffba37')
const pixelHeart = ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000']
function coatColor(id, part, x, y, base, stripe, white) {
  const a = abs(x),
    c = base.clone()
  const { pattern } = cats[id]
  if (part === 'head') {
    let stripes = 0
    for (let i = 0; i < 3; i++) {
      const width = [0.157, 0.13, 0.11][i]
      const u = y - [0.69, 0.84, 1.03][i]
      const d = a - i * (0.379 + 0.172 * u)
      stripes = max(
        stripes,
        smooth(0.012, 0.08, u) * (1 - smooth(width * 0.61, width + 0.053, abs(d) / sqrt(max(0.001, u * 3)))),
      )
    }
    for (let j = 0; j < 2; j++) {
      const u = a - (1.64 + j * 0.018)
      const d = y - (0.229 - 0.46 * j) + u * (0.24 - 0.51 * j)
      stripes = max(stripes, smooth(0, 0.15, u) * (1 - smooth(0.118, 0.22, abs(d) / sqrt(max(0.001, u * 2)))))
    }
    if (pattern === 'calico') {
      const patch = (x < 0 ? 1 : 0) * smooth(0.43, 0.58, a + y * 0.47) + smooth(1.54, 1.68, x + y * 0.37)
      c.lerp(x < 0 ? rgb('#523641') : rgb('#ee9642'), min(patch, 1))
    } else if (pattern === 'point') {
      const mask = ((a - 0.38) / 1.44) ** 2 + ((y + 0.2) / 1.15) ** 2
      c.lerp(stripe, 1 - smooth(0.39, 1.35, mask))
    } else if (pattern === 'tuxedo') {
      c.lerp(white, 1 - smooth(0.06, 0.14, a - 0.32 + 0.35 * y))
    } else if (pattern === 'bengal') {
      // Broken rings around the temples and cheeks.
      const u = (a - 0.28 * y) * 2.45
      const v = (y + 0.18 * a) * 2.32
      const dx = u + 0.5 * Math.floor(v) + 0.08 * sin(5 * y)
      const r = Math.hypot(dx - Math.floor(dx) - 0.5, v - Math.floor(v) - 0.5)
      const rings = (1 - smooth(0.24, 0.38, r)) * (0.36 + 0.64 * smooth(0.06, 0.18, r))
      c.lerp(stripe, max(stripes * 0.92, rings * smooth(0.77, 1.05, a * 0.59 + y * 0.31)))
    } else if (pattern === 'heart') {
      const heart = (x / 0.48) ** 2 + ((y - 0.96) / 0.46 - 0.55 * Math.sqrt(a / 0.48)) ** 2
      const cap = smooth(1.45, 1.61, a + 0.61 * y + 0.29 * x)
      c.lerp(stripe, max(cap, 1 - smooth(0.74, 0.97, heart)))
    } else if (pattern === 'tortoise') {
      const patches = sin(4 * x - 1.6 * y) + 0.55 * cos(7 * y + x) + 0.32 * sin(9 * x + 6 * y)
      c.lerp(stripe, smooth(0.05, 0.46, patches))
      c.lerp(white, 1 - smooth(0.06, 0.17, abs(x + 0.16 * y)))
    } else if (pattern === 'ragdoll') {
      const mask = smooth(0.35, 0.68, a + 0.52 * y) * (1 - smooth(1.48, 2.38, a + 0.37 * y))
      c.lerp(stripe, mask)
    } else if (pattern === 'moon') {
      // A warm crescent against the blue-grey coat.
      const outer = 1 - smooth(0.34, 0.39, Math.hypot(x, y - 1.03))
      const inner = smooth(0.295, 0.35, Math.hypot(x - 0.135, y - 1.125))
      c.lerp(moonlight, outer * inner)
    } else if (pattern === 'honey') {
      const cap = smooth(0.7, 0.82, y + 0.38 * a + 0.12 * cos(5 * x))
      c.lerp(stripe, cap * (0.75 + 0.25 * stripes))
      c.lerp(white, 1 - smooth(0.18, 0.27, abs(a - 1.52) + abs(y - 0.56) * 0.45))
    } else if (pattern === 'pastel') {
      c.lerp(stripe, 1 - smooth(1, 1.12, ((x - 1.17) / 1.01) ** 2 + ((y - 0.14) / 0.96) ** 2))
      c.lerp(cream, smooth(0.9, 1.08, y - 0.55 * x))
    } else if (pattern === 'fox') {
      const blaze = a + 0.48 * y - 0.44
      c.lerp(white, 1 - smooth(0.0, 0.08, blaze))
      c.lerp(stripe, 0.85 * stripes * smooth(0.28, 0.65, a))
    } else if (pattern === 'silver') {
      const bands = cos(13 * (a - 0.32 * y + 0.13 * sin(3 * y)))
      c.lerp(stripe, smooth(0.1, 0.79, bands) * smooth(0.24, 1.22, y + 0.4 * a))
      c.lerp(white, 1 - smooth(0.09, 0.32, abs(y - 0.39 + 0.35 * a)))
    } else if (pattern === 'domino') {
      const mask = ((a - 0.97) / 0.99) ** 2 + (y / 0.785) ** 2
      c.lerp(stripe, 1 - smooth(0.96, 1.12, mask))
      c.lerp(stripe, smooth(1.12, 1.22, y + 0.21 * a))
    } else if (pattern === 'marble') {
      const waves = 7 * y + 2.35 * sin(3 * x + 0.56 * y) + 1.55 * sin(6 * x)
      c.lerp(stripe, smooth(-0.32, 0.68, cos(waves)) * smooth(0.2, 0.8, y + 0.59 * a))
    } else if (pattern === 'split') {
      const half = smooth(-0.04, 0.04, x + 0.034 * sin(8 * y))
      c.lerp(stripe, half)
      c.multiplyScalar(1 - 0.24 * stripes)
    } else if (pattern === 'pixelHeart') {
      c.lerp(stripe, stripes * smooth(0.55, 0.84, a))
      const row = Math.floor((1.42 - y) / 0.147)
      const column = Math.floor(x / 0.147 + 3.5)
      if (pixelHeart[row]?.[column] === '1') c.copy(white)
    } else if (pattern === 'daisy') {
      const cap = smooth(0.55, 0.69, y + 0.33 * a + 0.085 * cos(6 * x))
      c.lerp(stripe, max(cap, 0.64 * stripes))
      const v = y - 1.02
      const radius = Math.hypot(x, v)
      const edge = 0.335 + 0.095 * sin(5 * Math.atan2(v, x))
      c.lerp(white, 1 - smooth(edge - 0.04, edge + 0.04, radius))
      c.lerp(pollen, 1 - smooth(0.105, 0.155, radius))
    } else if (pattern !== 'snow') c.lerp(stripe, stripes)
    const bib = -0.47 + 0.151 * cos(a * 3.1) + 0.72 * Math.exp(-a * a * 3.34)
    if (pattern === 'point')
      c.lerp(white, 0.84 * (1 - smooth(0.25, 1.05, (x / 0.99) ** 2 + ((y + 0.66) / 0.54) ** 2)))
    else c.lerp(white, 1 - smooth(-0.04, 0.084, y - bib))
    c.lerp(blush, 0.78 * Math.exp(-(((a - 1.42) / 0.343) ** 2 + ((y + 0.468) / 0.194) ** 2)))
    c.multiplyScalar(1.007 + 0.005 * y)
  } else if (part === 'body') {
    c.lerp(stripe, 1 - smooth(0.07, 0.17, abs(y - 0.15 + 0.2 * a)))
    c.lerp(white, 1 - smooth(0.77, 0.94, a + 0.24 * y))
    c.multiplyScalar(0.99 - 0.29 * smooth(0.0, 0.56, y))
  } else if (part === 'ear') {
    if (['calico', 'point', 'heart', 'ragdoll', 'domino', 'honey', 'daisy', 'pixelHeart'].includes(pattern))
      c.copy(stripe)
    if ((pattern === 'split' && x > 0) || (pattern === 'tortoise' && x < 0)) c.copy(stripe)
    if (pattern === 'pastel') c.copy(x > 0 ? stripe : cream)
    c.lerp(white, 0.16 * (1 - y))
  } else c.copy(pattern === 'point' ? stripe : white)
  return c
}
function geometry(pos, normals, colors, index) {
  const geo = new T.BufferGeometry()
  for (const [key, data] of Object.entries({ position: pos, normal: normals, color: colors }))
    geo.setAttribute(key, new T.Float32BufferAttribute(data, 3))
  geo.setIndex(index)
  return geo
}
function furPart(parent, material, id, part, center, radii, hairs, seed) {
  const random = rng(seed),
    [cx, cy, cz] = center,
    [rx, ry, rz] = radii
  const { coat, stripe, light, fluff = 1 } = cats[id],
    cols = [coat, stripe, light].map(rgb)
  const sign = Math.sign(cx),
    ear = part === 'ear',
    head = part === 'head'
  const geo = new T.SphereGeometry(1, head ? 160 : 72, head ? 112 : 52)
  const { position, normal } = geo.attributes,
    colors = []
  function sample(x, y, z) {
    const k = head ? 1 - 0.089 * y + 0.052 * Math.exp(-((y + 0.32) ** 2) / 0.08) : ear ? 1 - y * 0.68 : 1
    const p = vec(x * rx * k + cx + (ear ? sign * y * 0.34 : 0), y * ry + cy, z * rz + cz)
    const n = vec(x / rx, (y + (ear ? 0.52 : 0)) / ry, z / rz).normalize()
    const color = coatColor(id, part, p.x, head ? p.y : y, ...cols)
    return [p, n, color]
  }
  for (let i = 0; i < position.count; i++) {
    const [p, n, c] = sample(position.getX(i), position.getY(i), position.getZ(i))
    position.setXYZ(i, p.x, p.y, p.z)
    normal.setXYZ(i, n.x, n.y, n.z)
    colors.push(c.r, c.g, c.b)
  }
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  mesh(parent, geo, material)
  // Tapered, combed strands start just inside the coat and break up the silhouette.
  const pos = [],
    norm = [],
    color = [],
    idx = []
  for (let i = 0; i < hairs; i++) {
    const angle = (random() - 0.5) * 3.54,
      y = random() * 2 - 1,
      q = sqrt(1 - y * y)
    const [p, n, c] = sample(sin(angle) * q, y, cos(angle) * q)
    const len = fluff * (0.43 + random() * 0.72) * (head ? 0.119 : ear ? 0.063 : 0.086)
    const dir = vec(
      n.x * 0.69 + (random() - 0.5) * 0.64,
      n.y * 0.48 - 0.32 + (random() - 0.5) * 0.64,
      n.z * 0.31,
    )
    if (ear) dir.y += 0.61
    if (head && y > 0.4) dir.y += 0.41
    dir.normalize()
    const cross = vec(-dir.y, dir.x, 0)
      .normalize()
      .multiplyScalar(0.006 + random() * 0.009)
    const tip = p.clone().addScaledVector(dir, len).addScaledVector(n, 0.013)
    p.addScaledVector(n, -0.009)
    const u = p.clone().add(cross),
      v = p.clone().sub(cross)
    pos.push(u.x, u.y, u.z, v.x, v.y, v.z, tip.x, tip.y, tip.z)
    const tint = 0.922 + random() * 0.149
    for (let k = 0; k < 3; k++) {
      norm.push(n.x, n.y, n.z)
      const m = k === 2 ? tint + 0.063 : tint
      color.push(c.r * m, c.g * m, c.b * m)
    }
    idx.push(i * 3, i * 3 + 1, i * 3 + 2)
  }
  mesh(parent, geometry(pos, norm, color, idx), material)
}

export function kitten(id) {
  const root = new T.Group(),
    head = group(root, 0, 1.031, 0),
    body = group(root, 0, -1.02, 0)
  const uniforms = { left: { value: spots.map(() => 1) }, dirt: { value: mud }, wet: { value: 0 } }
  function coat(offset) {
    const c = paint('#ffffff', 0.013, {
      vertices: true,
      uniforms,
      header: dirtHeader,
      fragment: `
   if(${offset === -2.051 ? 'P.y < -0.544' : 'false'}) discard; vec2 point=P.xy+vec2(0.,${offset.toFixed(3)});
   ${dirtShader}`,
      end: `
   diffuse+=vec3(.27,.21,.115)*pow(1.-clamp(n.z,0.,1.),2.)*max(0.,n.y+.2);
  `,
    })
    c.side = T.DoubleSide
    return c
  }
  const face = coat(0),
    bib = coat(-2.051),
    foot = coat(-5)
  furPart(body, bib, id, 'body', [0, 0, 0], [1.51, 1.65, 1.04], 15500, 17)
  furPart(head, face, id, 'head', [0, 0, 0], [2.28, 1.663, 1.43], 64000, 37)
  const eyes = [],
    paws = [],
    ears = [],
    lids = []
  const cat = cats[id]
  const iris = paint('#251623', 0, {
    header: 'uniform vec3 amber;',
    uniforms: { amber: { value: rgb(cats[id].eye) } },
    fragment: 'float r=length(P.xy);',
    end: `
   diffuse=mix(vec3(.108,.059,.078),vec3(.22,.136,.105),smoothstep(.17,.95,P.y));
   diffuse+=vec3(.12,.092,.075)*exp(-sq((P.y-.42)*6.));
   diffuse=mix(diffuse,amber,smoothstep(.71,.81,r)*(1.-smoothstep(.89,.99,r))*(1.-smoothstep(-.78,.27,P.y)));
   diffuse+=vec3(.19,.12,.07)*exp(-sq((r-.7)*12.))*max(0.,-P.y);
 `,
  })
  for (const i of [-1, 1]) {
    const ear = group(head, 0, 0, -0.17)
    ears.push(ear)
    ear.scale.y = cat.ears ?? 1
    furPart(ear, face, id, 'ear', [1.488 * i, 1.199, 0], [0.716, 1.079, 0.477], 6800, 44 + i)
    const inside = paint('#ff9ca0', 0.045, {
      fragment: `col*=.91+.24*P.y;col+=vec3(.16,.18,.11)*pow(abs(P.x),3.);`,
    })
    const geo = new T.SphereGeometry(1, 48, 36),
      a = geo.attributes.position
    for (let k = 0; k < a.count; k++) a.setX(k, a.getX(k) * (1 - 0.59 * a.getY(k)))
    const inset = mesh(ear, geo, inside, 1.581 * i, 1.384, 0.317)
    inset.scale.set(0.487, 0.68, 0.197)
    inset.rotation.z = -i * 0.311
    for (let k = 0; k < 3; k++) {
      const fluff = oval(
        ear,
        '#ffecce',
        i * (1.843 + k * 0.043),
        1.083 + k * 0.103,
        0.483,
        0.065,
        0.201 - k * 0.032,
        0.055,
      )
      fluff.rotation.z = i * (0.56 + 0.134 * k)
    }
    const eye = group(head, i * 0.976, 0.002, 1.304)
    eyes.push(eye)
    eye.rotation.y = i * 0.267
    const lid = group(head, i * 0.976, 0.002, 1.399)
    lids.push(lid)
    lid.rotation.y = i * 0.267
    line(
      lid,
      '#462222',
      [
        [-0.332, -0.06, 0],
        [-0.194, 0.058, 0.019],
        [0, 0.105, 0.049],
        [0.194, 0.058, 0.019],
        [0.332, -0.06, 0],
      ],
      0.045,
    )
    const w = cat.eyeWidth ?? (id === 1 ? 0.506 : 0.479)
    oval(eye, '#592f24', 0, 0.015, -0.019, w + 0.017, 0.528, 0.208)
    const eyePaint = i === 1 && cat.rightEye ? iris.clone() : iris
    if (eyePaint !== iris) eyePaint.uniforms.amber.value.copy(rgb(cat.rightEye))
    oval(eye, eyePaint, 0, 0, 0, w, 0.512, 0.226)
    const glint = paint('#ffffff', 0, { fragment: 'col=vec3(1.);', end: 'diffuse=vec3(1.);' })
    oval(eye, glint, -0.14, 0.18, 0.196, 0.112, 0.12, 0.037)
    oval(eye, glint, 0.137, 0.058, 0.222, 0.047, 0.05, 0.021)
    oval(eye, '#ffe7c0', 0.186, -0.272, 0.167, 0.037)
    oval(head, '#ffedd4', i * 0.874, 0.669, 1.235, 0.162, 0.061, 0.04).rotation.z = i * 0.216
    for (let k = 0; k < 3; k++) {
      const x = 0.476 + 0.105 * k
      oval(head, '#ae765a', i * x, -0.458 - 0.069 * (k % 2), 1.374 - 0.021 * k, 0.027)
      const y = -0.466 - 0.151 * k
      line(
        head,
        paint('#fff9ec', 0),
        [
          [i * 1.35, y, 1.171],
          [i * 1.93, y + 0.046 - k * 0.026, 1.18],
          [i * (2.741 - 0.071 * k), y + 0.216 - 0.198 * k, 1.02],
        ],
        0.018 - k * 0.002,
      )
    }
    line(
      head,
      '#51282b',
      [
        [0, -0.42, 1.515],
        [i * 0.071, -0.525, 1.485],
        [i * 0.203, -0.562, 1.474],
        [i * 0.331, -0.476, 1.456],
      ],
      0.034,
    )
    const paw = group(root, i * 1.29, -1.544, 3.126)
    paws.push(paw)
    paw.rotation.z = i * 0.117
    furPart(paw, foot, id, 'paw', [0, 0, 0], [0.534, 0.461, 0.46], 4100, 66 + i)
    for (let j = -1; j <= 1; j++) {
      oval(
        paw,
        cat.pattern === 'point' ? cat.stripe : cat.light,
        j * 0.246,
        -0.127 + 0.047 * abs(j),
        0.197 - abs(j) * 0.047,
        0.221,
        0.305,
        0.278,
      )
    }
  }
  const nose = paint(cat.nose ?? '#fb8182', 0.29, { fragment: 'col*=.91+.11*P.y;' })
  const snout = oval(head, nose, 0, -0.313, 1.476, 0.176, 0.119, 0.099)
  snout.geometry = snout.geometry.clone()
  const v = snout.geometry.attributes.position
  for (let k = 0; k < v.count; k++) v.setX(k, v.getX(k) * (1 + 0.43 * v.getY(k)))
  const tongue = oval(head, '#ff8495', 0, -0.589, 1.422, 0.124, 0.15, 0.043)
  const mouth = oval(head, '#5d2432', 0, -0.551, 1.406, 0.159, 0.174, 0.071)
  tongue.position.z = 1.469
  return {
    root,
    head,
    body,
    paws,
    uniforms,
    eyes,
    lids,
    tongue,
    mouth,
    animate(t, x, y, busy, happy) {
      const breathe = sin(t * 2.52)
      head.position.y = 1.031 + 0.038 * breathe
      head.rotation.y = 0.082 * x
      head.rotation.x = -0.051 * y
      head.rotation.z = 0.022 * sin(t * 1.36) + x * 0.042 + (happy ? 0.088 : 0)
      const blink = min(1, abs(((t + 1.6) % 4.4) - 2.2) * 9)
      eyes.forEach((e, i) => {
        e.visible = !busy && blink > 0.54
        lids[i].visible = !e.visible
        e.scale.y = blink
      })
      tongue.visible = mouth.visible = happy || busy
      if (happy) head.position.y += 0.085 * abs(sin(t * 4.2))
      body.scale.y = 1 + breathe * 0.021
      ears[0].rotation.z = 0.024 * max(0, sin(3 * t)) ** 12
    },
  }
}

// Cache the expensive fur passes on software WebGL. Each part keeps its own
// depth buffer so that the moving eyes, lather and tools still intersect it.
export function cacheCoat(cat, renderer) {
  const { head, root, body, paws, uniforms } = cat
  const camera = new T.OrthographicCamera(-3, 3, 2.52, -2.52, 0.1, 40.1)
  camera.position.z = 20
  const targets = []
  const move = new T.Scene()
  const program = new Map()
  function cache(parent, parts, offset) {
    for (const part of parts) {
      move.add(part)
      part.traverse((o) => {
        if (o.material?.uniforms?.dirt) {
          const key = o.material
          if (!program.has(key)) {
            const frozen = key.clone()
            frozen.fragmentShader = frozen.fragmentShader.replace(dirtShader, '')
            program.set(key, frozen)
          }
          o.material = program.get(key)
        }
      })
    }
    const rt = new T.WebGLRenderTarget(840, 706, { depthTexture: new T.DepthTexture(840, 706) })
    renderer.setRenderTarget(rt)
    renderer.render(move, camera)
    renderer.setRenderTarget(null)
    targets.push(rt)
    // The full-resolution geometry is no longer needed by this cached view.
    move.traverse((obj) => {
      if (obj.geometry?.attributes.color) obj.geometry.dispose()
    })
    move.clear()
    const mat = new T.ShaderMaterial({
      uniforms: { ...uniforms, skin: { value: rt.texture }, depth: { value: rt.depthTexture } },
      vertexShader: `varying vec2 v;varying float z;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);z=gl_Position.z*.5+.5;}`,
      fragmentShader: `
    varying vec2 v; varying float z;
    uniform sampler2D skin,depth;
    ${dirtHeader}
    void main(){
     vec4 skinColor=texture2D(skin,v);
     if(skinColor.a<.47)discard;
     vec3 col=skinColor.rgb/skinColor.a;
     vec2 point=(v-.5)*vec2(6.,5.04)+vec2(0.,${offset.toFixed(3)});
     ${offset === -5 ? '' : dirtShader}
     gl_FragDepth=z+texture2D(depth,v).x-.4975;
     gl_FragColor=vec4(col,1.);
    }`,
    })
    mesh(parent, new T.PlaneGeometry(6, 5.04), mat)
  }
  cache(
    head,
    head.children.filter((c) => ![...cat.eyes, ...cat.lids, cat.mouth, cat.tongue].includes(c)),
    0,
  )
  cache(body, [...body.children], -2.051)
  cache(root, paws, -5)
  for (const mat of program.values()) mat.dispose()
  cat.targets = targets
}
