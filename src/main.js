import * as T from 'three'
import { bakeRoom, duck, suds } from './bath'
import { kitten, cacheCoat } from './cat'
import { icons } from './tools'
import { SPONGE, water } from './care'
import { game } from './game'
import { effects } from './fx'
import { shade, sin, min, max, rng } from './model'
const $ = (s) => document.querySelector(s)
const canvas = $('#game'),
  probe = document.createElement('canvas').getContext('webgl2')
if (!probe) {
  $('#loading').textContent =
    'Для игры нужен браузер с поддержкой WebGL 2. Включите аппаратное ускорение и обновите страницу.'
  throw new Error('WebGL 2 unavailable')
}
const info = probe?.getExtension('WEBGL_debug_renderer_info')
const software =
  info && /swiftshader|llvmpipe|software/i.test(probe.getParameter(info.UNMASKED_RENDERER_WEBGL))
probe?.getExtension('WEBGL_lose_context')?.loseContext()
const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: !software })
icons(renderer)
const scene = new T.Scene(),
  camera = new T.OrthographicCamera(-8, 8, 5, -5, 0.1, 40.1)
camera.position.z = 20
let width,
  bg,
  cat = kitten(0)
if (software) cacheCoat(cat, renderer)
scene.add(cat.root)
// Keep progress in the game state, independently of the three most recent models.
const models = new Map([[0, cat]])
let bounce = -10
const tick = game(
  canvas,
  camera,
  (id) => {
    scene.remove(cat.root)
    if (models.has(id)) {
      cat = models.get(id)
      models.delete(id)
    } else {
      if (models.size === 3) {
        const [oldId, old] = models.entries().next().value
        old.targets?.forEach((target) => target.dispose())
        old.root.traverse((obj) => {
          if (!obj.isMesh) return
          if (obj.geometry.attributes.color || obj.geometry.type !== 'SphereGeometry') obj.geometry.dispose()
          if (obj.material.uniforms?.dirt || obj.material.uniforms?.amber) obj.material.dispose()
        })
        models.delete(oldId)
      }
      cat = kitten(id)
      if (software) cacheCoat(cat, renderer)
    }
    models.set(id, cat)
    scene.add(cat.root)
  },
  (x, y) => {
    if (Math.hypot(x - rubber.position.x, y - rubber.position.y - 0.2) > 0.77) return false
    bounce = performance.now() / 1000
    return true
  },
)
const animate = effects(scene)
const rubber = duck(scene)
const rnd = rng(317)
for (let j = -3; j <= 3; j++)
  suds(scene, j * 0.31, -1.671 + 0.041 * sin(j * 4), 2.88, 0.435 + 0.176 * rnd(), rnd)
shade(scene, 0, -1.724, 2.6, 2.31, 0.27, 0.25, '#427394')
for (const i of [-1, 1]) shade(scene, i * 1.3, -1.86, 3.01, 0.92, 0.417, 0.44, '#4e677c')
const duckShade = shade(scene, 0, -1.27, -0.88, 1, 0.284, 0.3, '#188694')
function resize() {
  const w = innerWidth,
    h = innerHeight,
    ratio = w / h
  const height = max(10, 8.05 / ratio)
  width = height * ratio
  const dpr = min(devicePixelRatio, 1.65, Math.sqrt(2350000 / (w * h)))
  renderer.setSize(w * dpr, h * dpr, false)
  camera.left = -width / 2
  camera.right = width / 2
  camera.top = height * 0.5
  camera.bottom = -height * 0.5
  camera.updateProjectionMatrix()
  bg?.dispose()
  const scale = software ? 0.72 : 1
  bg = bakeRoom(
    renderer,
    camera,
    width,
    Math.round(renderer.domElement.width * scale),
    Math.round(renderer.domElement.height * scale),
  )
  scene.background = bg.texture
  rubber.position.x = duckShade.position.x = min(3.76, width * 0.5 - 0.76)
  rubber.scale.setScalar(min(1, width / 9))
}
resize()
let resizing
window.addEventListener('resize', () => {
  clearTimeout(resizing)
  resizing = setTimeout(resize, 100)
})
const gl = renderer.getContext()
let last = 0,
  pending = null
function frame(ms) {
  requestAnimationFrame(frame)
  // A slow software driver can otherwise queue several stale positions.
  if (pending) {
    if (gl.clientWaitSync(pending, 0, 0) === gl.TIMEOUT_EXPIRED) return
    gl.deleteSync(pending)
    pending = null
  }
  const t = ms * 0.001
  const { state, pointer } = tick(min(0.2, t - last))
  last = t
  const points = state.tasks[SPONGE].values
  const busy = pointer.down && pointer.visible && Math.abs(pointer.x) < 2.57 && Math.abs(pointer.y - 1) < 2.24
  cat.animate(t, Math.tanh(pointer.x * 0.4), Math.tanh(pointer.y * 0.4), busy, state.done)
  cat.uniforms.left.value = points.map((f) => 1 - f)
  cat.uniforms.wet.value = points.reduce((sum, _, i) => sum + water(state, i), 0) / points.length
  animate(t, width, camera.top * 2, state, pointer)
  const hop = Math.max(0, 1 - (t - bounce) * 1.1)
  rubber.position.y = -0.936 + sin(t * 2) * 0.045 + hop * 0.514 * Math.abs(sin((t - bounce) * 8))
  rubber.rotation.z = 0.049 * sin(t * 2.35) + hop * 0.36 * sin((t - bounce) * 13)
  renderer.render(scene, camera)
  if (software) pending = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
  $('#loading')?.remove()
}
requestAnimationFrame(frame)
