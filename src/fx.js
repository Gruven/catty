import * as T from 'three'
import { group, oval, mesh, line, vec, rng, paint, pi, sin, cos, min, max } from './model'
import { star, tool } from './tools'
import { suds } from './bath'
import { foam, water, nextTool, SHOWER, DRYER, BRUSH } from './care'
import { spots } from './cat'
const film = new T.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  vertexShader: `varying vec3 N;void main(){N=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader: `
 varying vec3 N;
 float shine(vec2 v){return exp(-dot(v,v));}
 void main(){
  vec3 n=normalize(N);
  float r=length(n.xy);
  vec3 tint=.77+.24*sin(vec3(0.,2.1,4.2)+10.*r-2.*n.x+3.*n.y);
  float a=.12+.48*r*r*r+.27*pow(1.-n.z,3.);
  vec3 c=mix(tint,vec3(1.),.24);
  float glow=shine((n.xy-vec2(-.34,.38))*vec2(4.,4.7));
  glow+=shine(vec2((r-.78)*19.,(n.x+.35)*3.))*max(n.y,0.)*2.;
  glow+=shine(vec2((r-.91)*26.,(n.x-.2)*2.))*max(-n.y,0.)*1.4;
  glow+=2.*shine((n.xy-vec2(-.728,.065))*17.);
  glow+=smoothstep(.963,1.,r)*.82;
  gl_FragColor=vec4(mix(c,vec3(1.),clamp(glow,0.,1.)),min(1.,a+glow*.84));
 }`,
})
function droplet(p, x, y, z, s) {
  const g = group(p, x, y, z)
  const a = oval(g, paint('#63d3ff', 0.63), 0, 0, 0, 0.131, 0.189, 0.132)
  a.geometry = a.geometry.clone()
  const v = a.geometry.attributes.position
  for (let k = 0; k < v.count; k++) {
    const m = 1 - 0.53 * v.getY(k)
    v.setX(k, v.getX(k) * m)
    v.setZ(k, v.getZ(k) * m)
  }
  oval(g, '#ffffff', -0.052, 0.009, 0.121, 0.023, 0.042, 0.016)
  g.scale.setScalar(s)
  return g
}
export function effects(scene) {
  const random = rng(14)
  const bubbles = [
    [-3.17, 2.1, 0.358],
    [3.57, 2.31, 0.514],
    [2.91, 2.92, 0.133],
    [-3.29, 0.49, 0.162],
    [3.14, 0.72, 0.206],
    [-6.91, 0.54, 0.316],
    [6.26, -0.033, 0.209],
    [7.24, 2.74, 0.328],
    [-7.61, -2.14, 0.414],
    [6.604, -2.86, 0.456],
    [-3.85, -2.21, 0.145],
    [4.51, -2.56, 0.122],
    [-5.63, -3.72, 0.276],
    [5.3, -4.23, 0.235],
    [-7.61, 1.27, 0.086],
  ].map(([x, y, r]) => ({ x, y, r, obj: oval(scene, film, x, y, 4.2, r) }))
  const lather = spots.map(([x, y, r], j) => {
    const o = suds(scene, x, y + 1.031, 2.25, r * 2.7 + 0.23, random)
    for (let i = 0; i < 5; i++)
      oval(o, film, (random() - 0.5) * 0.81, random() * 0.43 - 0.083, 0.46, 0.104 + random() * 0.132)
    const d = droplet(scene, x, y + 0.961, 2.011, 1)
    droplet(d, 0.174, 0.135, -0.012, 0.56)
    const sparkle = star(scene, x, y + 1.031, 2.85, 0.21)
    const ring = mesh(
      scene,
      new T.TorusGeometry(0.35, 0.023, 6, 40),
      paint('#65fff6', 0.4),
      x,
      y + 1.031,
      2.95,
    )
    return { o, d, sparkle, ring, s: o.scale.x }
  })
  const tools = [0, 1, 2, 3].map((i) => {
    const g = group(scene, 0, 0, 6)
    g.add(tool(i))
    if (i === 1) {
      for (let j = 0; j < 6; j++)
        line(
          g,
          paint('#a0eaff', 0.6),
          [
            [0.068 + j * 0.095, 0.22, 0.59],
            [-0.317 + j * 0.133, -0.694, 0.57],
          ],
          0.027,
        )
    }
    if (i === 2) g.rotation.y = pi
    return g
  })
  const burst = Array.from({ length: 18 }, (_, i) => {
    const g = star(scene, 0, 0, 4, 0.1)
    g.visible = false
    return g
  })
  const drops = Array.from({ length: 16 }, (_, i) => droplet(scene, 0, 0, 4, 0.33))
  function update(t, width, height, state, pointer) {
    const { done, tasks, tool } = state,
      down = pointer.down && !done
    bubbles.forEach(({ x, y, r, obj }, i) => {
      obj.position.set(x + 0.127 * sin(t * 0.4 + i), y + 0.14 * cos(t * 0.81 + i), 4.3)
      if (height > 11 && i < 3) obj.position.y += (height - 10) * 0.203
      obj.visible = Math.abs(x) < width * 0.5 + 0.43
    })
    lather.forEach(({ o, d, s, sparkle, ring }, i) => {
      const l = foam(state, i),
        wet = water(state, i)
      const needed = nextTool(state, i)
      sparkle.visible = needed === BRUSH
      sparkle.rotation.z = 0.24 * sin(t * 3 + i)
      sparkle.scale.setScalar((0.22 + 0.038 * sin(t * 4 + i)) * (1 - 0.5 * tasks[BRUSH].values[i]))
      ring.visible = needed === tool && (tool !== 0 || tasks[tool].values[i] > 0)
      ring.scale.setScalar(1.27 - 0.46 * tasks[tool].values[i] + 0.04 * sin(t * 3 + i))
      o.visible = l > 0.002
      d.visible = wet > 0.002
      o.scale.setScalar(s * Math.sqrt(l) * (1 + 0.05 * sin(5 * t + i)))
      d.scale.setScalar(Math.sqrt(wet))
      d.position.y = spots[i][1] + 0.926 + sin(t * 3 + i) * 0.065
    })
    tools.forEach((g, i) => {
      g.visible = pointer.visible && tool === i && !done
      if (!g.visible) return
      const x = pointer.x + (tool === 2 ? 0.479 : 0),
        y = pointer.y + (tool === 1 ? 0.323 : 0)
      g.position.set(x, y, 6)
      g.rotation.z = down ? 0.135 * sin(19 * t) : 0.032 * sin(3 * t)
      g.scale.setScalar((down ? 0.644 : 0.784) * (i === 2 ? 1.13 : 1))
    })
    drops.forEach((d, i) => {
      d.visible = down && tool === SHOWER
      const f = (t * 2.57 + i * 0.184) % 1
      d.position.x = pointer.x + randomOffset(i) * (0.69 + f * 0.23)
      d.position.y = pointer.y + 0.264 - f * 1.338
    })
    burst.forEach((g, i) => {
      g.visible = done || (down && (tool === BRUSH || tool === DRYER) && i < 6)
      if (!g.visible) return
      const f = (t * (done ? 0.694 : 1.75) + i * 0.284) % 1
      const angle = i * 2.44
      const radius = done ? 2.19 + f * 0.72 : 0.34 + f * 0.51
      g.position.x = (done ? 0 : pointer.x) + cos(angle) * radius
      g.position.y = (done ? 0.63 : pointer.y) + sin(angle) * radius * 0.84
      g.scale.setScalar(sin(f * pi) * (done ? 0.175 : 0.095))
      g.rotation.z = f * 1.54
    })
  }
  return update
}
function randomOffset(i) {
  return sin(i * 14.64) * 0.5
}
