import * as T from 'three'
import { oval, mesh, box, cyl, ring, group, paint, rng, shade } from '../model'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export function garden(scene) {
  const random = rng(843)
  // Group static garden details into one draw call per material.
  const scenery = new T.Group()
  const sky = new T.ShaderMaterial({
    side: T.BackSide,
    vertexShader: `varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 v;void main(){gl_FragColor=vec4(mix(vec3(.99,.995,.863),vec3(.29,.773,1.),smoothstep(-.05,.44,normalize(v).y)),1.);}`,
  })
  mesh(scene, new T.SphereGeometry(37, 36, 24), sky)
  cyl(scene, '#92d55b', 0, -0.55, 0, 26, 0.42)
  for (let i = 0; i < 20; i++) {
    const t = i * 0.314
    oval(
      scenery,
      i % 2 ? '#84cfa4' : '#8bd4ba',
      16 * Math.cos(t),
      -0.51,
      16 * Math.sin(t),
      5,
      2 + random() * 3,
      5,
    )
    for (let j = 0; j < 4; j++)
      oval(
        scenery,
        '#ffffff',
        19 * Math.cos(t) + j * 1.1,
        4.2 + (i % 3) * 1.46,
        19 * Math.sin(t),
        2,
        random() + 0.5,
        1.6,
      )
  }
  for (const s of [-1, 1]) {
    const o = group(scenery, s * 4.28, -0.35, -4.65)
    cyl(o, '#b57644', 0, 1.7, 0, 0.32, 4, 0.21)
    for (let j = 0; j < 16; j++)
      oval(
        o,
        ['#58b36c', '#85c750', '#a4d656'][j % 3],
        (random() - 0.5) * 3.1,
        3 + random() * 2,
        (random() - 0.5) * 2,
        1.14,
        1.17,
        1.1,
      )
  }
  for (let i = -16; i <= 16; i++) {
    const x = i * 0.49,
      z = -3.9
    box(scenery, '#fff6db', x, 0.55, z, 0.432, 1.86, 0.13, 0.06)
    oval(scenery, '#fff6db', x, 1.448, z, 0.216, 0.2, 0.064)
  }
  for (const y of [0.21, 1.08]) box(scenery, '#e6c789', 0, y, -4.03, 16, 0.174, 0.14, 0.03)
  const blooms = ['#ff6982', '#ffcd37', '#fffdf2', '#ba90ff']
  for (let i = 0; i < 70; i++) {
    const a = (2 * Math.PI * i) / 70
    const radius = 3.55 + random() * 0.46
    const x = Math.sin(a) * radius,
      z = Math.cos(a) * radius
    const h = z > 0 ? 0.29 : 0.51 + random() * 0.43
    oval(scenery, ['#87bd30', '#4ead54', '#79c842', '#359568'][i % 4], x, -0.12, z, 0.54, h, 0.53)
    if (i % 2 || z > 1) continue
    for (let j = 0; j < 4; j++) {
      const flower = group(scenery, x + (random() - 0.5) * 0.51, random() * 0.55 + h - 0.37, z + 0.39)
      flower.rotation.x = -random() * 0.67
      const color = blooms[Math.floor(random() * 4)]
      for (let k = 0; k < 5; k++)
        oval(flower, color, 0.067 * Math.cos(k * 1.257), 0.067 * Math.sin(k * 1.257), 0, 0.05, 0.058, 0.033)
      oval(flower, '#ffb222', 0, 0, 0.045, 0.043)
    }
  }
  scenery.updateMatrixWorld()
  const groups = new Map()
  scenery.traverse((o) => {
    if (!o.isMesh) return
    if (!groups.has(o.material)) groups.set(o.material, [])
    const geo = o.geometry.clone().applyMatrix4(o.matrixWorld)
    if (!geo.index) geo.setIndex(Array.from({ length: geo.attributes.position.count }, (_, i) => i))
    groups.get(o.material).push(geo)
  })
  for (const [mat, geos] of groups) mesh(scene, mergeGeometries(geos), mat)
  const platform = group(scene)
  shade(platform, 0, -0.33, 0, 3.8, 3.8, 0.46, '#234c38').rotation.x = -Math.PI / 2
  cyl(platform, '#148f90', 0, -0.205, 0, 2.77, 0.265)
  ring(platform, '#49e3cc', 0, -0.089, 0, 2.72, 0.071)
  const deck = paint('#edb672', 0.055, {
    fragment: `
    float t=P.x*2.87;
    float grain=sin(92.*P.x+2.2*sin(3.*P.z+sin(7.*P.x)))+.52*sin(205.*P.x+3.*P.z);
    col*=.97+.026*grain+.047*sin(floor(t)*5.13);
    col*=.61+.39*smoothstep(.01,.048,abs(fract(t)-.5));
  `,
  })
  mesh(platform, new T.CylinderGeometry(2.694, 2.69, 0.122, 100), deck, 0, -0.061, 0)
  ring(platform, '#ffda8b', 0, -0.04, 0, 2.683, 0.045)
  for (let j = 0; j < 26; j++) {
    const a = j * 2.4,
      r = 1.36 + random() * 1.14
    oval(
      platform,
      paint('#91d7da', 0.84),
      Math.sin(a) * r,
      0.008,
      Math.cos(a) * r,
      0.016 + 0.039 * random(),
      0.016,
      0.031,
    )
  }
}

// The cat turns on the platform. Only changes in camera elevation or zoom
// require a new background render. Keep the deck sharp and soften the fence.
export function gardenView(renderer, camera, scene) {
  const background = new T.Scene()
  garden(background)
  const surface = new T.WebGLRenderTarget(1, 1, { depthTexture: new T.DepthTexture(1, 1) })
  const result = new T.WebGLRenderTarget(1, 1)
  const pass = new T.Scene()
  const uniforms = {
    colorMap: { value: surface.texture },
    depth: { value: surface.depthTexture },
    ratio: { value: 1 },
    distanceToCat: { value: 8.5 },
  }
  mesh(
    pass,
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: `
    uniform sampler2D colorMap,depth;
    uniform float ratio,distanceToCat;
    varying vec2 v;
    void main(){
      float z=3./(60.-texture2D(depth,v).x*59.95);
      float blur=smoothstep(.35,2.95,z-distanceToCat);
      vec2 dir=vec2(.0046,0.);
      vec3 color=texture2D(colorMap,v).rgb;
      for(int i=1;i<=16;i++){
        dir=mat2(-.737,.676,-.676,-.737)*dir;
        color+=texture2D(colorMap,v+dir*vec2(1.,ratio)*blur*sqrt(float(i)/16.)).rgb;
      }
      color/=17.;
      color=mix(color,vec3(.95,.99,1.),.13*blur);
      color*=1.-.26*dot(v-.5,v-.5);
      gl_FragColor=vec4(pow(color,vec3(2.12)),1.);
    }`,
    }),
  )
  scene.background = result.texture
  let last = ''
  return function update() {
    const key = [camera.position.y, camera.position.z, camera.aspect, innerHeight].join()
    if (key === last) return
    last = key
    const { width, height } = renderer.domElement
    surface.setSize(width, height)
    result.setSize(width, height)
    uniforms.ratio.value = camera.aspect
    uniforms.distanceToCat.value = Math.hypot(camera.position.y - 1.52, camera.position.z)
    renderer.setRenderTarget(surface)
    renderer.render(background, camera)
    renderer.setRenderTarget(result)
    renderer.render(pass, camera)
    renderer.setRenderTarget(null)
  }
}
