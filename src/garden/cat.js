import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { vec, rng, mesh, group, rgb, oval, paint, shade, line } from '../model.js'
import { mudField, origin, scale, size } from './mud.js'

export const cats = [
  { name: 'Дымка', seed: 3, coat: '#9ba4b2', dark: '#343341', light: '#fffafa', eye: '#8ad7ed' },
  { name: 'Честер', seed: 2, coat: '#db8645', dark: '#8c4226', light: '#fff1d9', eye: '#8ac255' },
  { name: 'Симба', seed: 4, coat: '#ad825f', dark: '#39302a', light: '#fff3df', eye: '#e2a138' },
]
const { sin, cos, abs, min, max, PI } = Math
const smooth = (a, b, x) => T.MathUtils.smoothstep(x, a, b)
const vertexShader = `
 varying vec3 vColor,local,n;
 uniform float time;
 void main(){
   n=normalMatrix*normal;
   local=position;
   vColor=color;
   vec3 p=position;
   float tip=smoothstep(1.48,2.13,-p.z)*smoothstep(1.68,3.,p.y);
   p.x+=.107*tip*sin(time*1.67);
   p.y+=.045*tip*cos(time*1.67);
   p.y+=.013*sin(time*2.7)*smoothstep(1.,1.83,p.y)*(1.-smoothstep(.42,1.2,p.z));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`
const fragmentShader = `
 precision highp sampler3D;
 uniform sampler3D dirt;
 uniform vec3 offset,ratio;
 varying vec3 vColor,local,n;
 float hash(vec3 p){
   p=fract(p*vec3(.1031,.103,.0973));
   p+=dot(p,p.yzx+33.33);
   return fract((p.x+p.y)*p.z);
 }
 void main(){
   vec3 N=normalize(n);
   float f=texture(dirt,(local+offset)*ratio).r;
   float grain=hash(floor(local*195.));
   float grit=hash(floor(local*62.));
   float mud=smoothstep(.18,.48,f+.25*(grain-.5)+.13*(grit-.5));
   vec3 brown=mix(vec3(.48,.295,.168),vec3(.244,.13,.072),f)+.065*(grit-.5);
   vec3 C=mix(vColor,brown,mud);
   float light=dot(N,normalize(vec3(-.52,.8,.42)));
   float rim=pow(1.-abs(N.z),3.);
   float occlusion=.68+.32*smoothstep(.0,.32,local.y);
   vec3 result=C*mix(vec3(.62,.60,.66),vec3(1.13,1.08,1.0),smoothstep(-.8,1.,light));
   result+=vec3(.32,.265,.19)*rim*(.7+N.y*.36);
   result+=vec3(1.,.93,.77)*pow(max(0.,dot(N,normalize(vec3(-.37,.64,.65)))),18.)*(.055+.16*mud*grain);
   gl_FragColor=vec4((result+.045*(grain-.5))*occlusion,1.);
 }`

// Build a softly tapered limb or torso from elliptical cross-sections.
function loft(sections, alongZ = false) {
  const rings = sections.length * 4,
    sides = 42
  const g = new T.SphereGeometry(1, sides, rings)
  const pos = g.attributes.position
  const path = new T.CatmullRomCurve3(sections.map(([height, r, depth]) => vec(height, r, depth)))
  const center = new T.CatmullRomCurve3(sections.map(([height, , , shift = 0]) => vec(height, shift, 0)))
  for (let j = 0; j <= rings; j++) {
    const t = 1 - j / rings,
      p = path.getPoint(t),
      drift = center.getPoint(t).y
    for (let i = 0; i <= sides; i++) {
      const a = (2 * PI * i) / sides
      const x = -cos(a) * p.y,
        z = sin(a) * p.z
      pos.setXYZ(j * (sides + 1) + i, x, alongZ ? drift - z : p.x, alongZ ? p.x : z + drift)
    }
  }
  g.computeVertexNormals()
  return g
}

export function makeCat(id) {
  const desc = cats[id],
    random = rng(843)
  const base = rgb(desc.coat),
    dark = rgb(desc.dark),
    white = rgb(desc.light)
  const root = new T.Group(),
    parts = []
  const head = group(root, 0, 2.13, 1.26)
  head.rotation.y = 0.73
  head.updateMatrix()
  function coat(part, x, y, z) {
    const a = abs(x),
      col = base.clone()
    let band = 0,
      bib = 0
    if (part === 'face') {
      const side = smooth(0.3, 0.57, a)
      const lines = cos(x * 32 + sin(7 * x) * 1.5 + sin(y * 11) * 0.32)
      const cheeks = cos(y * 30 + a * 6 + sin(x * 15) * 0.29)
      band = max(
        smooth(0.04, 0.44, y + 0.17 * a) * smooth(0.08, 0.84, lines),
        side * smooth(0.28, 0.92, cheeks) * (1 - smooth(0.05, 0.4, y)),
      )
      bib = 1 - smooth(-0.04, 0.05, y + 0.29 - 0.34 * Math.exp(-a * a * 66) - 0.04 * cos(9 * x))
    } else if (part === 'ear') {
      band = smooth(0.32, 0.73, y)
    } else if (part === 'paw' || part === 'chin') {
      bib = 1
    } else if (part === 'tail') {
      band = smooth(0.1, 0.77, cos(y * 17 + z * 4 + 0.5 * x))
      bib = smooth(2.84, 3.0, y)
    } else if (part === 'leg') {
      band = smooth(0.1, 0.87, sin(21 * y + z * 3 + sin(4 * x))) * 0.76
      bib = 1 - smooth(0.37, 0.45, y + 0.07 * sin(8 * x))
    } else {
      band =
        smooth(-0.29, 0.82, cos(14 * z + 3 * sin(y * 5 + x) + 0.37 * sin(17 * y + 8 * x))) *
        smooth(1, 1.68, y)
      bib = max(1 - smooth(0.86, 1.16, y + 0.14 * a), smooth(1.23, 1.46, z - 0.59 * a))
    }
    col.lerp(dark, 0.86 * band)
    col.lerp(white, bib)
    if (part === 'face' && z > 0.25) {
      const sockets = ((a - 0.26) / 0.204) ** 2 + ((y - 0.042) / 0.176) ** 2
      col.multiplyScalar(0.62 + 0.38 * smooth(0.71, 1.67, sockets))
      col.lerp(white, 0.67 * (1 - smooth(0.036, 0.103, a + 0.22 * y)))
    }
    return col
  }
  function add(geo, part, x = 0, y = 0, z = 0, isHead = false) {
    geo.translate(x, y, z)
    const pos = geo.attributes.position,
      colors = []
    for (let i = 0; i < pos.count; i++) {
      const c = coat(part, pos.getX(i), pos.getY(i), pos.getZ(i))
      colors.push(c.r, c.g, c.b)
    }
    geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    if (isHead) geo.applyMatrix4(head.matrix)
    geo.deleteAttribute('uv')
    parts.push(geo)
  }
  function ball(part, x, y, z, w, h, d, isHead = false) {
    add(new T.SphereGeometry(1, 42, 30).scale(w, h, d), part, x, y, z, isHead)
  }
  // Spine, shoulders, tucked waist and rump.
  add(
    loft(
      [
        [-1.53, 0, 0, 1.42],
        [-1.4, 0.37, 0.45, 1.38],
        [-1.09, 0.55, 0.64, 1.38],
        [-0.61, 0.54, 0.61, 1.34],
        [-0.15, 0.49, 0.59, 1.34],
        [0.54, 0.56, 0.67, 1.32],
        [0.96, 0.5, 0.63, 1.34],
        [1.28, 0.32, 0.49, 1.39],
        [1.45, 0, 0, 1.45],
      ],
      true,
    ),
    'body',
  )
  ball('body', 0, 1.73, 1.01, 0.5, 0.62, 0.49)
  for (const s of [-1, 1]) {
    const stride = 0.11 * s
    add(
      loft([
        [0.1, 0, 0, 0],
        [0.17, 0.145, 0.145, 0.04],
        [0.4, 0.121, 0.129, 0],
        [0.87, 0.15, 0.166, -0.05],
        [1.28, 0.212, 0.31, -0.025],
        [1.67, 0.205, 0.28, 0],
        [1.88, 0, 0, 0],
      ]),
      'leg',
      s * 0.318,
      0,
      0.92 + stride,
    )
    add(
      loft([
        [0.09, 0, 0, 0],
        [0.24, 0.143, 0.145, -0.05],
        [0.6, 0.139, 0.156, -0.2],
        [0.86, 0.19, 0.23, -0.025],
        [1.12, 0.259, 0.365, 0.13],
        [1.5, 0.249, 0.38, 0.08],
        [1.78, 0.156, 0.23, 0.04],
        [1.91, 0, 0, 0.04],
      ]),
      'leg',
      s * 0.369,
      0,
      -1.009 - stride,
    )
    for (const [x, z] of [
      [s * 0.318, 0.92 + stride],
      [s * 0.369, -1.009 - stride],
    ]) {
      ball('paw', x, 0.138, z + 0.064, 0.181, 0.137, 0.231)
      for (let j = -1; j <= 1; j++)
        ball('paw', x + j * 0.095, 0.093, z + 0.219 - 0.025 * abs(j), 0.082, 0.088, 0.103)
      shade(root, x, 0.008, z + 0.08, 0.34, 0.45, 0.56, '#381e19').rotation.x = -PI / 2
    }
  }
  shade(root, 0, 0.005, 0, 1.13, 2.07, 0.42, '#4b2217').rotation.x = -PI / 2
  const tail = new T.CatmullRomCurve3(
    [
      [0, 1.58, -1.23],
      [-0.13, 1.67, -1.63],
      [-0.18, 2.02, -1.9],
      [-0.14, 2.55, -1.99],
      [0.05, 2.92, -2.05],
      [0.36, 3.04, -2.08],
      [0.57, 2.89, -2.07],
    ].map((p) => vec(...p)),
  )
  add(new T.TubeGeometry(tail, 88, 0.129, 24, false), 'tail')
  ball('tail', 0.57, 2.89, -2.07, 0.129, 0.129, 0.129)
  // Rounded cheeks, brow, muzzle and ears in head-local space.
  const skull = new T.SphereGeometry(1, 72, 48)
  const p = skull.attributes.position
  for (let j = 0; j < p.count; j++) {
    const x = p.getX(j),
      y = p.getY(j),
      z = p.getZ(j)
    const cheek = Math.exp(-((y + 0.28) ** 2) / 0.085)
    p.setXYZ(j, x * (0.641 + 0.055 * cheek), y * 0.586, z * 0.54 + max(0, z) * 0.055 * cheek)
  }
  skull.computeVertexNormals()
  add(skull, 'face', 0, 0, 0, true)
  ball('chin', 0, -0.335, 0.46, 0.212, 0.135, 0.158, true)
  const eyes = []
  for (const s of [-1, 1]) {
    const ear = loft([
      [0.19, 0.04, 0.04],
      [0.32, 0.236, 0.135],
      [0.48, 0.207, 0.12],
      [0.72, 0.112, 0.076],
      [0.878, 0.03, 0.023],
      [0.89, 0, 0],
    ])
    const a = ear.attributes.position
    for (let j = 0; j < a.count; j++) {
      const y = a.getY(j)
      a.setX(j, a.getX(j) + s * (0.274 + 0.304 * y))
      a.setZ(j, a.getZ(j) - y * 0.125)
    }
    ear.computeVertexNormals()
    add(ear, 'ear', 0, 0, 0, true)
    const pink = paint('#ed9987', 0.14, { fragment: 'col*=.71+.29*smoothstep(-1.,1.,P.y);' })
    const inset = mesh(
      head,
      loft([
        [-0.21, 0, 0],
        [-0.163, 0.126, 0.041],
        [-0.05, 0.14, 0.05],
        [0.16, 0.06, 0.03],
        [0.225, 0, 0],
      ]),
      pink,
      s * 0.455,
      0.565,
      0.043,
    )
    inset.rotation.z = -s * 0.32
    inset.rotation.x = -0.31
    for (let j = 0; j < 10; j++) {
      const y = 0.43 + 0.19 * random()
      line(
        head,
        '#ffe8c9',
        [
          [s * 0.345, y, 0.117],
          [s * 0.403, y + 0.045, 0.136],
          [s * (0.421 + random() * 0.066), y + 0.116, 0.11],
        ],
        0.003,
        false,
      )
    }
    ball('chin', s * 0.134, -0.221, 0.524, 0.179, 0.146, 0.155, true)
    const eye = group(head, s * 0.258, 0.042, 0.483)
    eye.rotation.y = 0.24 * s
    eye.rotation.z = s * 0.118
    eyes.push(eye)
    function lens(mat, w, h, z) {
      const geo = new T.SphereGeometry(1, 40, 32)
      const p = geo.attributes.position
      for (let k = 0; k < p.count; k++) {
        const x = p.getX(k)
        p.setY(k, p.getY(k) * (0.99 - 0.32 * x * x))
      }
      geo.scale(w, h, 0.074)
      geo.computeVertexNormals()
      return mesh(eye, geo, mat, 0, 0, z)
    }
    lens('#3b291e', 0.183, 0.147, 0)
    const iris = paint(desc.eye, 0.17, {
      fragment: `
    vec2 u=P.xy/vec2(.171,.133); float r=length(u);float ang=atan(u.y,u.x);
    col*=.88+.09*cos(ang*47.+1.4*sin(ang*29.))+.07*sin(ang*77.);
    col=mix(col,vec3(.95,.76,.32),.34*(1.-r));
    col*=1.-.56*smoothstep(.71,1.,r);
    col*=1.-.44*smoothstep(.0,.87,u.y);
    col=mix(vec3(.073,.057,.061),col,smoothstep(.86,.95,length(u*vec2(1.62,1.09))));
    `,
      end: `diffuse+=vec3(.17,.22,.26)*smoothstep(.15,.62,u.y)*(1.-smoothstep(.66,.83,r));`,
    })
    lens(iris, 0.171, 0.133, 0.012)
    oval(eye, '#ffffff', -0.044, 0.046, 0.09, 0.028, 0.023, 0.013)
    oval(eye, '#fff6db', 0.038, -0.049, 0.087, 0.009)
    line(
      head,
      '#64372f',
      [
        [0, -0.298, 0.62],
        [s * 0.044, -0.319, 0.626],
        [s * 0.13, -0.332, 0.613],
        [s * 0.2, -0.304, 0.608],
      ],
      0.008,
    )
    for (let r = 0; r < 3; r++)
      for (let j = 0; j < 3; j++)
        oval(
          head,
          '#945e46',
          s * (0.134 + 0.043 * j),
          -0.204 - r * 0.034 + 0.012 * j,
          0.68 - j * 0.011 - 0.008 * r,
          0.008,
        )
    for (let j = 0; j < 6; j++) {
      const y = -0.188 - j * 0.023
      const endY = y + 0.25 - 0.077 * j
      line(
        head,
        '#fff9e7',
        [
          [s * 0.184, y, 0.665],
          [s * 0.39, y + 0.029, 0.72],
          [s * 0.69, y * 0.7 + 0.28 * endY, 0.698],
          [s * (0.91 + 0.14 * random()), endY, 0.58],
        ],
        0.003,
        false,
      )
    }
  }
  const nose = oval(head, paint('#cc7266', 0.16), 0, -0.156, 0.681, 0.096, 0.058, 0.053)
  nose.geometry = nose.geometry.clone()
  const nosePos = nose.geometry.attributes.position
  for (let i = 0; i < nosePos.count; i++) nosePos.setX(i, nosePos.getX(i) * (1 + 0.52 * nosePos.getY(i)))
  for (const s of [-1, 1]) oval(head, '#784340', s * 0.06, -0.154, 0.724, 0.016, 0.01, 0.009)
  line(
    head,
    '#8e5147',
    [
      [0, -0.191, 0.685],
      [0, -0.23, 0.663],
      [0, -0.302, 0.618],
    ],
    0.006,
  )
  const skin = mergeGeometries(parts)
  const { position, normal, color } = skin.attributes
  const field = mudField(position.array, desc.seed)
  const dirt = new T.Data3DTexture(field.values, ...size)
  dirt.format = T.RedFormat
  dirt.minFilter = dirt.magFilter = T.LinearFilter
  dirt.needsUpdate = true
  const material = new T.ShaderMaterial({
    vertexShader,
    fragmentShader,
    vertexColors: true,
    side: T.DoubleSide,
    uniforms: {
      time: { value: 0 },
      dirt: { value: dirt },
      offset: { value: vec(...origin) },
      ratio: { value: vec(...size.map((n) => scale / n)) },
    },
  })
  const surface = mesh(root, skin, material)
  // Sample the surface by area to grow tapered guard hairs across every join.
  const idx = skin.index.array,
    verts = [],
    tints = [],
    normals = []
  const A = vec(),
    B = vec(),
    C = vec(),
    P = vec(),
    N = vec(),
    D = vec(),
    E = vec(),
    F = vec()
  for (let i = 0; i < idx.length; i += 3) {
    const ia = idx[i],
      ib = idx[i + 1],
      ic = idx[i + 2]
    A.fromBufferAttribute(position, ia)
    B.fromBufferAttribute(position, ib).sub(A)
    C.fromBufferAttribute(position, ic).sub(A)
    const count = Math.floor(D.crossVectors(B, C).length() * 1470 + random())
    for (let j = 0; j < count; j++) {
      let u = random(),
        v = random()
      if (u + v > 1) {
        u = 1 - u
        v = 1 - v
      }
      const blend = (target, attr) =>
        target
          .fromBufferAttribute(attr, ia)
          .multiplyScalar(1 - u - v)
          .addScaledVector(E.fromBufferAttribute(attr, ib), u)
          .addScaledVector(E.fromBufferAttribute(attr, ic), v)
      P.copy(A).addScaledVector(B, u).addScaledVector(C, v)
      blend(N, normal).normalize()
      blend(F, color).multiplyScalar(0.77 + 0.42 * random())
      const short = (P.z > 1.31 && P.y > 1.8) || (P.z > 0 && P.y > 2.42)
      const len = (short ? 0.037 : 0.073) * (0.45 + random() * 0.83)
      D.set(random() - 0.5, random() - 0.5, random() - 0.5)
        .cross(N)
        .normalize()
        .multiplyScalar(0.004 + 0.005 * random())
      E.copy(N).multiplyScalar(len * 0.68)
      E.y -= len * 0.53
      E.z -= P.y > 1 ? len * 0.52 : 0
      E.x += len * (random() - 0.5) * 0.51
      P.addScaledVector(N, -0.005)
      verts.push(
        P.x + D.x,
        P.y + D.y,
        P.z + D.z,
        P.x - D.x,
        P.y - D.y,
        P.z - D.z,
        P.x + E.x,
        P.y + E.y,
        P.z + E.z,
      )
      for (let n = 0; n < 3; n++) {
        normals.push(N.x, N.y, N.z)
        tints.push(F.x, F.y, F.z)
      }
    }
  }
  const fur = new T.BufferGeometry()
  for (const [name, data] of Object.entries({ position: verts, normal: normals, color: tints }))
    fur.setAttribute(name, new T.Float32BufferAttribute(data, 3))
  mesh(root, fur, material)
  return { root, surface, field, dirt, eyes }
}
