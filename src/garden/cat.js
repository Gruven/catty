import * as T from 'three'
import { MeshBVH, acceleratedRaycast } from 'three-mesh-bvh'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { vec, rng, mesh, group, rgb, oval, paint, shade, line } from '../model.js'
import { mudField } from './mud.js'
import { beads, coatMaterial } from './coat.js'
import { reactions } from './reactions.js'

import { cats } from './cats.js'
export { cats }

const { sin, cos, abs, min, max, PI } = Math
const smooth = (a, b, x) => T.MathUtils.smoothstep(x, a, b)
// Build a softly tapered limb or torso from elliptical cross-sections.
function loft(sections, alongZ = false, detail = 1) {
  const rings = sections.length * 4 * detail,
    sides = 42 * detail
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

export function makeCat(id, roll = Math.random, savedField) {
  const desc = cats[id],
    random = rng(843)
  const base = rgb(desc.coat),
    dark = rgb(desc.dark),
    white = rgb(desc.light)
  const root = new T.Group(),
    parts = []
  const offset = desc.legOffset ?? 0
  const head = group(root, 0, 2.13 + offset, 1.26)
  head.scale.set(...desc.face)
  const { build } = desc
  head.rotation.y = 0.73
  head.updateMatrix()
  const ginger = rgb('#ef8a36')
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
    if (build === 'siamese') {
      if (part === 'face') band = 1 - smooth(0.2, 1.26, (a / 0.57) ** 2 + ((y + 0.14) / 0.58) ** 2)
      else if (part === 'leg') band = 1 - smooth(0.25, 0.95, y)
      else band = part === 'body' ? 0 : 1
      col.lerp(dark, band)
    } else if (build === 'ragdoll') {
      // The white inverted V runs from the forehead down to the chin.
      const mask = smooth(-0.02, 0.045, a - 0.15 + y * 0.66)
      if (part === 'face') col.copy(white).lerp(dark, mask)
      else if (part === 'ear' || part === 'tail') col.copy(dark)
      else col.lerp(dark, part === 'leg' ? 0.49 : 0.25 * smooth(1.2, 1.9, y)).lerp(white, bib)
    } else if (build === 'bengal') {
      if (part === 'body') {
        // Stagger the rosettes along each flank and vary the outline of each one.
        const u = z * 2.73 + 0.1 * sin(y * 12 + x)
        const v = y * 3.66 + 0.34 * sin(7 * z + 4 * x)
        const radius = Math.hypot(u - Math.round(u), v - Math.round(v))
        col.lerp(dark, (1 - smooth(0.32, 0.43, radius)) * (0.29 + 0.71 * smooth(0.14, 0.24, radius)))
      } else col.lerp(dark, band)
      col.lerp(white, bib)
    } else if (build === 'abyssinian') {
      const ridge = (1 - smooth(0.01, 0.32, a)) * smooth(1.45, 1.8, y)
      col.lerp(dark, part === 'body' ? 0.6 * ridge : part === 'tail' ? smooth(2.42, 2.92, y) : 0.35 * band)
      col.lerp(white, 0.64 * bib)
    } else if (build === 'angora' || build === 'bombay') {
      col.lerp(dark, 0.17 * band).lerp(white, 0.29 * bib)
    } else if (build === 'persian') {
      col.lerp(dark, 0.52 * smooth(0.16, 0.92, y + 0.32 * sin(z * 4)) * (part === 'body' ? 0.4 : 1))
      col.lerp(white, bib)
    } else if (build === 'munchkin') {
      col.lerp(dark, 0.83 * band)
      const patch = sin(3.4 * x + 3 * z) + cos(4 * y - z) + 0.24 * sin(y * 8)
      col.lerp(white, part === 'body' ? max(bib, smooth(0.18, 0.34, patch)) : bib)
    } else if (build === 'bobtail') {
      const patch = sin(4.5 * x + 3 * y) + cos(4 * z + 2.5 * y) + 0.35 * sin(y * 8 - 3 * x)
      col.lerp(
        x + sin(z * 4) * 0.3 > 0 ? ginger : dark,
        part === 'ear' || part === 'tail' ? 1 : smooth(-0.2, 0.12, patch),
      )
      col.lerp(white, bib)
    } else {
      col.lerp(dark, 0.86 * band)
      col.lerp(white, bib)
    }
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
    geo.setAttribute('headPart', new T.BufferAttribute(new Float32Array(pos.count).fill(isHead ? 1 : 0), 1))
    if (isHead) geo.applyMatrix4(head.matrix)
    else if (part === 'body') geo.scale(desc.width, 1, 1).translate(0, offset, 0)
    else if (part === 'tail') geo.translate(0, offset, 0)
    else if (part === 'leg') {
      if (desc.width < 0.9) geo.scale(0.91, 1, 1)
      if (offset)
        geo
          .translate(0, -0.16, 0)
          .scale(1, 1 + offset / 1.45, 1)
          .translate(0, 0.16, 0)
    }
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
      build === 'bengal' ? 3 : 1,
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
  if (build === 'bobtail') {
    ball('tail', 0, 1.68, -1.48, 0.23, 0.27, 0.25)
    ball('tail', 0.1, 1.88, -1.57, 0.196, 0.207, 0.19)
  } else {
    const thickness = desc.tail ?? (build === 'coon' ? 0.194 : build === 'siamese' ? 0.083 : 0.129)
    const curl = desc.curl ?? 1
    const tail = new T.CatmullRomCurve3(
      [
        [0, 1.58, -1.23],
        [-0.13, 1.67, -1.63],
        [-0.18, 2.02, -1.9],
        [-0.14, 2.55, -1.99],
        [0.05, 2.92, -2.05],
        [0.36 * curl, 3.04, -2.08],
        [0.57 * curl, 2.89 - (curl - 1) * 0.49, -2.07],
      ].map((p) => vec(...p)),
    )
    add(new T.TubeGeometry(tail, 88, thickness, 24, false), 'tail')
    const tip = tail.getPoint(1)
    ball('tail', tip.x, tip.y, tip.z, thickness, thickness, thickness)
  }
  // Rounded cheeks, brow, muzzle and ears in head-local space.
  const skull = new T.SphereGeometry(1, 72, 48)
  const p = skull.attributes.position
  for (let j = 0; j < p.count; j++) {
    const x = p.getX(j),
      y = p.getY(j),
      z = p.getZ(j)
    const cheek = Math.exp(-((y + 0.28) ** 2) / 0.085)
    p.setXYZ(j, x * (0.641 + (desc.cheeks ?? 0.055) * cheek), y * 0.586, z * 0.54 + max(0, z) * 0.055 * cheek)
  }
  skull.computeVertexNormals()
  add(skull, 'face', 0, 0, 0, true)
  ball('chin', 0, -0.335, 0.46, 0.212, 0.135, 0.158, true)
  const eyes = [],
    lids = []
  for (const s of [-1, 1]) {
    if (build === 'fold') {
      // Fold the ear forward over the crown, with the tip pointing down.
      const folded = loft([
        [0.18, 0, 0],
        [0.37, 0.219, 0.14],
        [0.51, 0.205, 0.125],
        [0.62, 0.144, 0.076],
        [0.71, 0.051, 0.042],
        [0.74, 0, 0],
      ])
      const pos = folded.attributes.position
      for (let j = 0; j < pos.count; j++) {
        const y = pos.getY(j)
        const bend = smooth(0.37, 0.74, y)
        const angle = 2.45 * bend
        pos.setXYZ(
          j,
          pos.getX(j) + s * (0.445 + 0.025 * bend),
          y - 0.52 * bend * bend - pos.getZ(j) * sin(angle),
          0.02 + 0.435 * bend + pos.getZ(j) * cos(angle),
        )
      }
      folded.computeVertexNormals()
      add(folded, 'ear', 0, 0, 0, true)
    } else {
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
      const earGroup = group(head, 0, 0.32 * (1 - desc.ears), 0)
      earGroup.scale.y = desc.ears
      if (build === 'abyssinian') earGroup.rotation.z = -s * 0.21
      earGroup.updateMatrix()
      ear.applyMatrix4(earGroup.matrix)
      add(ear, 'ear', 0, 0, 0, true)
      if (build === 'coon') {
        for (let j = 0; j < 8; j++) {
          const d = (j - 4) * 0.009
          line(
            earGroup,
            desc.dark,
            [
              [s * (0.53 + d), 0.823, -0.096],
              [s * (0.56 + d), 0.898, -0.097],
              [s * (0.616 + d * 2), 1.024 - 0.01 * j, -0.153],
            ],
            0.006,
            false,
          )
        }
      }
      const pink = paint('#ed9987', 0.14, { fragment: 'col*=.71+.29*smoothstep(-1.,1.,P.y);' })
      const inset = mesh(
        earGroup,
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
          earGroup,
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
    }
    ball('chin', s * 0.134, -0.221, 0.524, 0.179, 0.146, 0.155, true)
    const eye = group(head, s * 0.258, 0.042, 0.483)
    eye.rotation.y = 0.24 * s
    eye.rotation.z = s * (desc.tilt ?? 0.118)
    eyes.push(eye)
    const lid = group(head, s * 0.258, 0.042, 0.483)
    lid.rotation.copy(eye.rotation)
    const arch = [
      [-0.158, -0.017, 0.081],
      [-0.086, 0.028, 0.093],
      [0, 0.041, 0.092],
      [0.086, 0.028, 0.083],
      [0.158, -0.017, 0.065],
    ]
    line(lid, '#ca9872', arch, 0.026)
    line(
      lid,
      '#211821',
      arch.map(([x, y, z]) => [x, y - 0.006, z + 0.016]),
      0.021,
    )
    line(
      lid,
      '#694340',
      [
        [s * 0.108, 0.008, 0.056],
        [s * 0.167, 0.025, 0.052],
        [s * 0.19, 0.055, 0.05],
      ],
      0.008,
    )
    lids.push(lid)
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
    const iris = paint(s > 0 && desc.otherEye ? desc.otherEye : desc.eye, 0.17, {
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
  const snout = group(head)
  const nose = oval(snout, paint(desc.nose ?? '#cc7266', 0.16), 0, -0.156, 0.681, 0.096, 0.058, 0.053)
  nose.geometry = nose.geometry.clone()
  const nosePos = nose.geometry.attributes.position
  for (let i = 0; i < nosePos.count; i++) nosePos.setX(i, nosePos.getX(i) * (1 + 0.52 * nosePos.getY(i)))
  for (const s of [-1, 1]) oval(snout, '#784340', s * 0.06, -0.154, 0.724, 0.016, 0.01, 0.009)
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
  const field = savedField ?? mudField(position.array, desc.seed, roll)
  const material = coatMaterial(field)
  const dirt = material.uniforms.dirt.value
  beads(root, skin, material.uniforms)
  skin.setAttribute('strand', new T.BufferAttribute(new Float32Array(position.count * 3), 3))
  const surface = mesh(root, skin, material)
  // Sample the surface by area to grow tapered guard hairs across every join.
  const toHead = head.matrix.clone().invert()
  const local = vec()
  const ruff = desc.mane ?? (build === 'coon' ? 1.45 : 1)
  const coatLength = 0.073 * desc.fluff
  const idx = skin.index.array,
    verts = [],
    tints = [],
    normals = [],
    strand = [],
    heads = []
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
    const headPart = skin.attributes.headPart.getX(ia)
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
      const variation = 0.45 + random() * 0.83
      D.set(random() - 0.5, random() - 0.5, random() - 0.5)
        .cross(N)
        .normalize()
        .multiplyScalar(0.004 + 0.005 * random())
      const jitter = (random() - 0.5) * 0.51
      if (headPart) {
        // The head is turned and scaled. Groom both cheeks in the same local
        // frame, with a gradual transition from the muzzle to the ruff.
        const { x, y, z } = local.copy(P).applyMatrix4(toHead)
        const cheek = smooth(0.31, 0.65, abs(x)) * (1 - smooth(0.06, 0.5, y))
        const jaw = (1 - smooth(-0.56, -0.13, y)) * (1 - smooth(0.19, 0.54, z))
        const fringe = max(cheek, jaw, 1 - smooth(-0.42, 0, z))
        const close = (0.03 + 0.014 * desc.fluff) * (1 - 0.63 * smooth(0.32, 0.55, z))
        const len = T.MathUtils.lerp(close, coatLength * Math.sqrt(ruff), fringe)
        // Comb away from the nose. Keep an outward component even where the
        // sweep would otherwise send the tip back under the skin.
        E.set(x * 0.92 + jitter, smooth(-0.22, 0.32, y) - 0.59, -0.72)
          .applyQuaternion(head.quaternion)
          .addScaledVector(N, 0.67 - E.dot(N))
          .multiplyScalar(len * variation)
      } else {
        const mane =
          P.z > 0.56 && P.y > 1.3 + offset && P.y < 2.1 + offset
            ? ruff
            : build === 'angora' && P.z < -1.5
              ? 1.95
              : 1
        const len = coatLength * mane * variation
        E.copy(N).multiplyScalar(len * 0.68)
        E.y -= len * 0.53
        E.z -= P.y > 1 ? len * 0.52 : 0
        E.x += len * jitter
      }
      P.addScaledVector(N, -0.005)
      heads.push(headPart, headPart, headPart)
      strand.push(0, 0, 0, 0, 0, 0, E.x, E.y, E.z)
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
  fur.setAttribute('strand', new T.Float32BufferAttribute(strand, 3))
  fur.setAttribute('headPart', new T.Float32BufferAttribute(heads, 1))
  mesh(root, fur, material)
  // Only test the skin for impacts, not every strand of hair.
  skin.boundsTree = new MeshBVH(skin)
  surface.raycast = acceleratedRaycast
  const react = reactions(desc, head, eyes, lids, snout, material.uniforms)
  return { root, surface, field, dirt, react, eyes }
}
