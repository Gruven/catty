import * as T from 'three'
import {
  at,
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
const snow = '#f9ffff'
function bottle(p, x, h, r, c, pump = false) {
  const o = group(p, x, 0, 0)
  o.scale.set(r, h, r)
  lathe(o, paint(c, 0.36), 0, 0, 0, [
    [0, 0],
    [0.78, 0],
    [0.93, 0.017],
    [1, 0.06],
    [1, 0.58],
    [0.99, 0.64],
    [0.9, 0.7],
    [0.66, 0.745],
    [0.47, 0.76],
    [0.46, 0.8],
    [0, 0.8],
  ])
  cyl(o, snow, 0, 0.81, 0, 0.5, 0.1)
  if (pump) {
    cyl(o, snow, 0, 0.903, 0, 0.21, 0.16)
    box(o, snow, 0.24, 0.99, 0, 1.35, 0.066, 0.47, 0.045)
    oval(o, snow, 0.87, 0.96, 0, 0.17, 0.047, 0.22)
  } else box(o, c, 0, 0.88, 0, 1.15, 0.105, 1, 0.05)
  oval(o, '#fff7dd', 0, 0.39, 0.932, 0.65, 0.183, 0.14)
  const logo = paw(o, c, 0, 0.392, 1.08, 0.61)
  logo.scale.y = (0.61 * r) / h
}
function plant(p, x) {
  const o = group(p, x, 0, 0)
  lathe(o, paint('#ffab87', 0.32), 0, 0, 0, [
    [0, 0],
    [0.28, 0],
    [0.33, 0.04],
    [0.414, 0.57],
    [0.43, 0.59],
    [0.434, 0.67],
    [0.41, 0.7],
    [0.353, 0.7],
    [0.33, 0.57],
    [0, 0.57],
  ])
  oval(o, '#754730', 0, 0.64, 0, 0.368, 0.052, 0.36)
  const random = rng(43)
  for (let i = 0; i < 14; i++) {
    const g = group(o, 0, 0.61, 0)
    g.rotation.y = i * 2.39
    const leaf = group(g, 0, 0, 0)
    leaf.rotation.z = 0.18 + i * 0.102
    const len = 1.36 - i * 0.045 + random() * 0.2
    const a = oval(
      leaf,
      ['#389775', '#53c890', '#8bdd8d', '#34b78c'][i % 4],
      0,
      len * 0.49,
      0,
      0.196,
      len * 0.5,
      0.087,
    )
    a.rotation.y = 0.56
    line(
      leaf,
      '#abe89a',
      [
        [0, 0, 0.08],
        [0, len * 0.55, 0.107],
        [0, 0.85 * len, 0.057],
      ],
      0.012,
    )
  }
}
function shelves(p, height) {
  for (const i of [-1, 1]) {
    const g = group(p, 5.63 * i, i < 0 ? 1.54 : 1.04, -4.95)
    g.rotation.x = 0.075
    if (height > 14) {
      g.position.set(i * 2.83, height * 0.239 + (i < 0 ? 0.29 : 0), -4.95)
      g.scale.setScalar(0.743)
    }
    const wood = paint('#ffc383', 0.12)
    box(g, wood, 0, -0.115, 0, 3.8, 0.24, 1.05, 0.098)
    for (const s of [-1, 1]) box(g, '#e99862', 1.33 * s, -0.306, -0.24, 0.19, 0.38, 0.45, 0.082)
    shade(g, 0.08, -0.32, -0.54, 2.65, 0.59, 0.19, '#236787')
    if (i < 0) {
      bottle(g, -0.965, 1.41, 0.36, '#ff85aa', true)
      bottle(g, -0.09, 1.07, 0.316, '#8e9bea')
      for (let j = 0; j < 2; j++)
        box(
          g,
          j ? '#fff4aa' : '#f3fcff',
          0.91,
          j * 0.231 + 0.12,
          0,
          1.06 - j * 0.18,
          0.24,
          0.64,
          0.117,
        ).rotation.y = 0.12 - j * 0.35
    } else {
      plant(g, 0.83)
      for (let j = 0; j < 3; j++) {
        const c = ['#ff94a5', '#ffbdc7', '#fff2dd'][j]
        const towel = box(g, c, -0.819, 0.154 + j * 0.303, 0, 1.62 - j * 0.064, 0.326, 0.85, 0.156)
        towel.rotation.y = 0.05 - j * 0.041
        box(towel, j === 2 ? '#ffbfbb' : '#ffe0dc', 0.36, 0, 0.408, 0.07, 0.23, 0.033, 0.014)
      }
    }
  }
}
function tap(p, x) {
  const g = group(p, x, -0.78, -1.7)
  g.rotation.x = 0.14
  lathe(g, chrome, 0, 0, 0, [
    [0, 0],
    [0.36, 0],
    [0.37, 0.08],
    [0.33, 0.15],
    [0.235, 0.19],
    [0.217, 0.7],
    [0.14, 0.76],
    [0, 0.78],
  ])
  line(
    g,
    chrome,
    [
      [0, 0.54, 0],
      [0, 1.36, 0],
      [0.09, 1.62, 0],
      [0.28, 1.77, 0],
      [0.53, 1.81, 0],
      [0.805, 1.74, 0],
      [0.97, 1.57, 0.02],
      [1.015, 1.27, 0.1],
    ],
    0.145,
    false,
  )
  cyl(g, chrome, 1.015, 1.21, 0.1, 0.196, 0.24)
  ring(g, '#56728d', 1.015, 1.099, 0.1, 0.158, 0.024)
  for (const i of [-1, 1]) {
    const h = group(g, i * 0.68, 0.03, 0)
    cyl(h, chrome, 0, 0.18, 0, 0.126, 0.31)
    cyl(h, chrome, 0, 0.055, 0, 0.227, 0.11)
    box(h, chrome, 0, 0.32, 0, 0.56, 0.14, 0.212, 0.064)
    oval(h, chrome, 0, 0.33, 0, 0.182, 0.125, 0.182)
    oval(h, i < 0 ? '#ff6576' : '#3eaeef', 0, 0.44, 0, 0.102, 0.037, 0.102)
  }
}
export function duck(p) {
  const g = group(p, 0, 0, 0),
    yellow = paint('#ffcd18', 0.36)
  oval(g, yellow, 0, 0, 0, 0.652, 0.393, 0.442)
  oval(g, yellow, 0.477, 0.168, 0, 0.247, 0.138, 0.26).rotation.z = 0.65
  oval(g, yellow, -0.207, 0.456, 0, 0.443, 0.424, 0.445)
  oval(g, '#ff7b12', -0.61, 0.363, 0.224, 0.244, 0.092, 0.218)
  oval(g, '#ed5e12', -0.603, 0.295, 0.221, 0.199, 0.063, 0.17)
  oval(g, yellow, 0.148, 0.019, 0.364, 0.326, 0.206, 0.103).rotation.z = 0.21
  oval(g, '#392431', -0.342, 0.518, 0.395, 0.077, 0.089, 0.036)
  oval(g, snow, -0.359, 0.549, 0.43, 0.021)
  oval(g, '#ff9361', -0.222, 0.381, 0.423, 0.095, 0.051, 0.022)
  g.rotation.y = 0.33
  return g
}
export function suds(p, x, y, z, s, random) {
  const g = group(p, x, y, z)
  for (let i = 0; i < 10; i++) {
    const a = random() * pi * 2,
      r = i === 0 ? 0 : random() * 0.64
    const size = i === 0 ? 0.36 : 0.064 + 0.278 * random()
    oval(g, i % 3 ? '#fbffff' : '#e8fcff', r * cos(a), size * 0.6 - 0.13, r * sin(a), size)
  }
  g.scale.setScalar(s)
  return g
}
export function room(width, height) {
  const p = new T.Scene(),
    random = rng(41)
  p.background = new T.Color('#c6eff5')
  const tile = 1.55
  for (let y = -4; y <= Math.ceil(height / 3); y++)
    for (let x = -Math.ceil(width / 3); x <= Math.ceil(width / 3); x++) {
      const c = ['#99e3ed', '#a6ecf1', '#a6e7ef', '#9be2ed', '#96dce9'][Math.floor(random() * 5)]
      box(p, paint(c, 0.034), x * tile, y * tile, -5.75, tile - 0.029, tile - 0.029, 0.34, 0.069)
    }
  shelves(p, height)
  tap(p, -min(5.2, max(4.05, width * 0.34)))
  const tub = group(p, 0, -1.13, 0)
  tub.rotation.x = 0.22
  const body = lathe(tub, paint('#eeffff', 0.29), 0, 0, 0, [
    [0, -15],
    [4.4, -15],
    [4.89, -4.6],
    [5.49, -3.92],
    [6.02, -2.61],
    [6.32, -1],
    [6.44, -0.21],
    [6.41, 0],
    [6.13, 0],
    [5.9, -1],
    [0, -1],
  ])
  body.scale.z = 0.49
  const rim = lathe(tub, paint('#fcffff', 0.41), 0, 0, 0, [
    [6, -0.21],
    [6.4, -0.23],
    [6.65, -0.19],
    [6.78, -0.113],
    [6.81, 0],
    [6.79, 0.084],
    [6.72, 0.14],
    [6.58, 0.169],
    [6.18, 0.169],
    [6.09, 0.15],
    [6.01, 0.108],
    [5.97, 0.02],
    [5.97, -0.21],
  ])
  rim.scale.z = 0.5
  oval(tub, paint('#54deec', 0.47), 0, -0.095, 0, 6.14, 0.117, 3.05)
  for (let i = 0; i < 55; i++) {
    const a = random() * pi * 2,
      r = 2.19 + random() * 0.63
    const x = 2 * r * cos(a),
      z = r * sin(a)
    if (i % 3 === 0 || Math.abs(x) < 2.78) suds(tub, x, 0.043, z, 0.56 + 0.74 * random(), random)
    else oval(tub, '#bcffff', x, 0.031, z, 0.056 + random() * 0.23, 0.014, 0.024 + random() * 0.05)
  }
  for (let i = 0; i < 18; i++) {
    const a = random() * pi * 2
    suds(tub, 3.26 * cos(a), 0.046, 1.71 * sin(a), 1.2 * random() + 0.66, random)
  }
  for (const i of [-1, 1]) {
    suds(tub, i * 2.2, 0.195, 2.96, 1.32, random)
    suds(tub, i * 4.92, 0.17, 2.09, 1.12, random)
    for (let j = 0; j < 4; j++)
      oval(tub, snow, i * (2.08 + random() * 0.63), 0.1 - random() * 0.26, 3.189, 0.06 + random() * 0.092)
  }
  return p
}

// Bake the stationary bathroom with screen-space contact shadows and soft window light.
export function bakeRoom(renderer, camera, width, w, h) {
  const height = camera.top * 2
  const roomScene = room(width, height)
  const target = new T.WebGLRenderTarget(w, h, { depthTexture: new T.DepthTexture(w, h), samples: 0 })
  renderer.setRenderTarget(target)
  renderer.render(roomScene, camera)
  const surface = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms: {
        colorMap: { value: target.texture },
        depth: { value: target.depthTexture },
        size: { value: new T.Vector2(width, height) },
      },
      vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: `
  uniform sampler2D colorMap,depth;
  uniform vec2 size;
  varying vec2 v;
  void main(){
   vec2 xy=(v-.5)*size;
   float z=texture2D(depth,v).x * 40.;
   float ao=0.;
   float angle=6.28*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
   vec2 dir=vec2(cos(angle),sin(angle));
   vec3 col=texture2D(colorMap,v).rgb;
   for(int i=1;i<=15;i++){
    float r=float(i)/15.;
    vec2 sampleUV=v+dir*(r*r*.57+.027)/size;
    float dz=z-texture2D(depth,sampleUV).x*40.;
    ao+=smoothstep(.013,.18,dz)*(1.-smoothstep(.29,1.98,dz));
    dir=mat2(-.737,.676,-.676,-.737)*dir;
   }
   col*=1.-ao/15.*vec3(.59,.53,.42);
   if(z>23.7){
     float band=xy.x+.71*xy.y;
     float sun=1.-smoothstep(1.09,2.24,abs(band+2.6));
     sun+=.58*(1.-smoothstep(.15,.83,abs(band+.06)));
     col=mix(col,vec3(1.,1.,.945),clamp(sun*.26+.045*xy.y,0.,.37));
   }
   col*=1.-.20*dot(v-.5,v-.5);col=pow(col,vec3(2.04));
   gl_FragColor=vec4(col,1.);
  }`,
    }),
  )
  const result = new T.WebGLRenderTarget(w, h)
  renderer.setRenderTarget(result)
  const scene = new T.Scene()
  scene.add(surface)
  renderer.render(scene, camera)
  renderer.setRenderTarget(null)
  target.dispose()
  surface.material.dispose()
  roomScene.traverse((o) => {
    if (o.geometry) o.geometry.dispose()
  })
  // Reduce sampling noise and give objects behind the kitten a little defocus.
  const soft = new T.WebGLRenderTarget(w, h)
  surface.material = new T.ShaderMaterial({
    uniforms: { source: { value: result.texture }, pixel: { value: new T.Vector2(1 / w, 1 / h) } },
    vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `
  uniform sampler2D source;uniform vec2 pixel;varying vec2 v;
  void main(){
   vec2 d=pixel*(.55+.58*smoothstep(.35,.68,v.y));
   vec4 c=texture2D(source,v)*.2;
   c+=.2*texture2D(source,v+d);
   c+=.2*texture2D(source,v-d);
   c+=.2*texture2D(source,v+d*vec2(1,-1));
   c+=.2*texture2D(source,v+d*vec2(-1,1));
   gl_FragColor=c;
  }`,
  })
  renderer.setRenderTarget(soft)
  renderer.render(scene, camera)
  renderer.setRenderTarget(null)
  result.dispose()
  surface.geometry.dispose()
  surface.material.dispose()
  return soft
}
