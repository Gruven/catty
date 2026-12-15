import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
export const { sin, cos, PI: pi, abs, pow, sqrt, min, max } = Math
export const vec = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)
export function rng(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
}
export function at(p, o, x = 0, y = 0, z = 0) {
  p.add(o)
  o.position.set(x, y, z)
  return o
}
export function group(p, ...pos) {
  return at(p, new T.Group(), ...pos)
}
export function rgb(hex) {
  return new T.Color(hex).convertLinearToSRGB()
}
const mats = new Map()
export const vertexShader = `
varying vec3 N,P,C;
void main(){
 N=normalMatrix*normal;
 P=position;
 #ifdef USE_COLOR
 C=color;
 #else
 C=vec3(1.);
 #endif
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
// Shading in display space for the soft, painted look of the game.
export function paint(color, gloss = 0.18, options = {}) {
  const key = color + '_' + gloss
  if (!options.fragment && mats.has(key)) return mats.get(key)
  const mat = new T.ShaderMaterial({
    uniforms: { base: { value: rgb(color) }, shine: { value: gloss }, ...options.uniforms },
    vertexColors: !!options.vertices,
    vertexShader,
    fragmentShader: `
  varying vec3 N,P,C;
  uniform vec3 base;
  uniform float shine;
  ${options.header || ''}
  float sq(float x){return x*x;}
  void main(){
    vec3 n=normalize(N);
    vec3 col=C*base;
    float spec=shine;
    ${options.fragment || ''}
    float d=dot(n,normalize(vec3(-.55,.8,.54)));
    float light=smoothstep(-.86,.97,d);
    float rim=pow(1.-clamp(n.z,0.,1.),3.);
    vec3 diffuse=col*mix(vec3(.69,.66,.72),vec3(1.05,1.018,.983),light);
    diffuse+=vec3(.07,.08,.105)*max(-n.y,0.);
    diffuse+=vec3(.16,.13,.09)*smoothstep(.42,1.,d);
    diffuse+=vec3(.22,.225,.21)*rim*(.6+n.y*.5);
    float highlight=pow(max(0.,dot(n,normalize(vec3(-.4,.62,.75)))),36.);
    highlight+=.73*pow(max(0.,dot(n,normalize(vec3(.65,.53,.45)))),23.);
    diffuse+=vec3(highlight+rim*.38)*spec;
    ${options.end || ''}
    gl_FragColor=vec4(diffuse,1.);
  }`,
  })
  if (!options.fragment) mats.set(key, mat)
  return mat
}
export function mesh(p, geo, c, ...pos) {
  return at(p, new T.Mesh(geo, c.isMaterial ? c : paint(c)), ...pos)
}
const ball = new T.SphereGeometry(1, 26, 18),
  small = new T.SphereGeometry(1, 12, 8)
export function oval(p, c, x, y, z, w, h = w, d = w) {
  const o = mesh(p, w < 0.265 ? small : ball, c, x, y, z)
  o.scale.set(w, h, d)
  return o
}
export function box(p, c, x, y, z, w, h, d, r = 0.12) {
  return mesh(p, new RoundedBoxGeometry(w, h, d, 4, r), c, x, y, z)
}
export function cyl(p, c, x, y, z, r, h, rt = r) {
  return mesh(p, new T.CylinderGeometry(rt, r, h, 48), c, x, y, z)
}
export function line(p, c, points, r, cap = true) {
  const curve = new T.CatmullRomCurve3(points.map((a) => vec(...a)))
  const tube = mesh(p, new T.TubeGeometry(curve, points.length * 6, r, 10), c)
  if (cap) for (const pt of [points[0], points.at(-1)]) oval(p, c, ...pt, r)
  return tube
}
export function ring(p, c, x, y, z, rad, r) {
  const o = mesh(p, new T.TorusGeometry(rad, r, 16, 96), c, x, y, z)
  o.rotation.x = pi / 2
  return o
}
export function lathe(p, c, x, y, z, points) {
  return mesh(
    p,
    new T.LatheGeometry(
      points.map(([r, y]) => new T.Vector2(r, y)),
      96,
    ),
    c,
    x,
    y,
    z,
  )
}
export function paw(p, c, x, y, z, s = 1) {
  const g = group(p, x, y, z)
  g.scale.setScalar(s)
  oval(g, c, 0, -0.2, 0, 0.53, 0.355, 0.17)
  for (const i of [-1, 1]) {
    oval(g, c, i * 0.19, -0.08, 0, 0.24, 0.31, 0.16).rotation.z = i * 0.55
    oval(g, c, i * 0.229, 0.49, 0, 0.177, 0.239, 0.14).rotation.z = -i * 0.16
    oval(g, c, i * 0.6, 0.23, 0, 0.154, 0.213, 0.13).rotation.z = -i * 0.54
  }
  return g
}
// A soft contact shadow on the plane beneath an object.
const shadowMaterials = {}
export function shade(p, x, y, z, w, h, opacity = 0.24, color = '#513451') {
  const id = opacity + color
  const mat = (shadowMaterials[id] ??= new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { tint: { value: rgb(color) }, alpha: { value: opacity } },
    vertexShader: `varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 v;uniform vec3 tint;uniform float alpha;void main(){gl_FragColor=vec4(tint,alpha*pow(max(0.,1.-dot(v,v)),2.));}`,
  }))
  return mesh(p, new T.PlaneGeometry(w * 2, h * 2), mat, x, y, z)
}
export const chrome = paint('#cccccc', 0.4, {
  fragment: `float band=n.y+n.x*.13;`,
  end: `
 diffuse=mix(vec3(.45,.62,.74),vec3(.94,.99,1.),smoothstep(-.37,.64,band));
 diffuse+=vec3(.36)*exp(-sq((band+.67)*5.));
 diffuse-=vec3(.29,.26,.23)*exp(-sq((band+.22)*13.));
 diffuse+=.32*exp(-sq((n.x+.49)*6.))+.18*exp(-sq((n.x-.74)*9.));
 diffuse-=.21*exp(-sq((n.x-.39)*7.));
 diffuse+=.6*highlight;
 `,
})

// Cached primitives, paints and shadows may still be in use by another model.
export function disposeModel(root) {
  const shared = new Set([...mats.values(), ...Object.values(shadowMaterials)])
  const materials = new Set()
  root.traverse(({ geometry, material }) => {
    if (geometry && geometry !== ball && geometry !== small) geometry.dispose()
    if (material && !shared.has(material)) materials.add(material)
  })
  for (const material of materials) material.dispose()
}
