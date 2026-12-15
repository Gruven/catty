import * as T from 'three'
import { makeCat, cats } from './cat'
import { gardenView } from './garden'
import { hose } from './hose'
import { vec } from '../model'
import { playToolSound, stopToolSound, prepareAudio, chime, toggle, enabled, tone } from '../audio'
import { SHOWER, catNavigation } from '../care'

const $ = (s) => document.querySelector(s)
const canvas = $('canvas'),
  dialog = $('dialog')
const gl = canvas.getContext('webgl2', { antialias: true, alpha: false })
if (!gl) {
  $('#load').textContent = 'Для игры нужен браузер с поддержкой WebGL 2.'
  throw new Error('WebGL 2 unavailable')
}
const renderer = new T.WebGLRenderer({ canvas, context: gl })
let fence
const scene = new T.Scene()
const camera = new T.PerspectiveCamera(36, 1, 0.05, 60)
const ray = new T.Raycaster()
const target = vec(0, 1.52, 0),
  aim = vec(),
  mouse = new T.Vector2()
const animals = []
const modes = [...document.querySelectorAll('nav button')]
const pointers = new Map()
let cat,
  navigation,
  index = 0,
  mode = 0,
  angle = -0.91,
  pitch = 0.219,
  zoom = 1,
  turn = 0
let spraying = false,
  rotating = false,
  previous,
  spacing,
  score = -1,
  oldTime = 0
const background = gardenView(renderer, camera, scene)
const spray = hose(scene, camera)
function positionCamera() {
  const d = 8.5 / zoom
  camera.position.set(0, d * Math.sin(pitch), d * Math.cos(pitch)).add(target)
  camera.lookAt(target)
  camera.updateMatrixWorld()
  cat.root.rotation.y = angle
  cat.root.updateMatrixWorld()
}
function resize() {
  camera.aspect = innerWidth / innerHeight
  camera.fov = (2 * Math.atan(Math.max(0.353, 0.315 / camera.aspect)) * 180) / Math.PI
  camera.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(1.7, devicePixelRatio, Math.sqrt(2350000 / (innerWidth * innerHeight))))
  renderer.setSize(innerWidth, innerHeight, false)
}
function hint(text) {
  $('#hint').textContent = text
}
function stop() {
  pointers.clear()
  spraying = rotating = false
  stopToolSound()
}
function select(i) {
  stop()
  mode = i
  modes.forEach((b, k) => b.setAttribute('aria-pressed', String(i === k)))
  canvas.style.cursor = i === 2 ? 'grab' : 'crosshair'
  if (score !== 100)
    hint(
      [
        'Удерживай, чтобы поливать котика',
        'Широкий душ для больших пятен',
        'Веди пальцем, чтобы повернуть котика',
      ][i],
    )
}
function update() {
  const changed = score !== -1
  if (cat.field.percent === score) return
  score = cat.field.percent
  $('output').textContent = score + '%'
  $('.meter div').style.width = score + '%'
  if (!changed || score === 100) {
    navigation = catNavigation(
      cats.map((_, i) => ({ done: animals[i]?.field.percent === 100 })),
      index,
    )
    $('#next').setAttribute('aria-label', 'Следующий котик — ' + cats[navigation.next].name)
    $('#prev').setAttribute('aria-label', 'Предыдущий котик — ' + cats[navigation.previous].name)
  }
  $('.cats').classList.toggle('won', navigation.highlight)
  $('footer').classList.toggle('won', score === 100)
  if (score === 100) {
    stop()
    if (changed) chime(true)
    hint('Чисто! Выбери другого котика')
    if (navigation.finished) {
      $('#victory').showModal()
    }
  } else if (score > 0) hint(score > 35 ? 'Поверни котика, чтобы найти грязь' : '')
}
function show(i) {
  stop()
  if (cat) scene.remove(cat.root)
  index = (i + cats.length) % cats.length
  cat = animals[index] ??= makeCat(index)
  scene.add(cat.root)
  $('.cats strong').textContent = cats[index].name
  angle = -0.91
  pitch = 0.219
  turn = 0
  zoom = 1
  positionCamera()
  score = -1
  select(0)
  update()
}
$('#prev').onclick = () => show(navigation.previous)
$('#next').onclick = () => show(navigation.next)
$('#help').onclick = () => {
  stop()
  dialog.showModal()
}
$('#close').onclick = $('#ok').onclick = () => dialog.close()
$('#victory').addEventListener('cancel', () => hint('Все котики чистые! Выбери котика, чтобы начать снова'))
$('#again').onclick = () => {
  $('#victory').close()
  for (const a of animals) {
    a.field.reset()
    a.dirt.needsUpdate = true
  }
  show(0)
}
$('#sound').onclick = () => {
  toggle()
  $('#sound').setAttribute('aria-label', enabled ? 'Выключить звук' : 'Включить звук')
  $('#waves').setAttribute('d', enabled ? 'M16 9q2 3 0 6M19 6q5 6 0 12' : 'M16 10l5 5M21 10l-5 5')
  if (spraying && enabled) playToolSound(SHOWER)
}
modes.forEach(
  (button, i) =>
    (button.onclick = () => {
      select(i)
      tone(625, 0.12)
    }),
)
function spin(direction) {
  turn += (direction * Math.PI) / 3
}
$('#left').onclick = () => spin(-1)
$('#right').onclick = () => spin(1)
window.addEventListener('keydown', (e) => {
  if ($('dialog[open]')) return
  if (e.key === 'ArrowLeft') spin(-1)
  if (e.key === 'ArrowRight') spin(1)
  if (['1', '2', '3'].includes(e.key)) select(+e.key - 1)
})
function gesture() {
  const [a, b] = pointers.values()
  spacing = b ? a.distanceTo(b) : 0
  previous = b ? a.clone().lerp(b, 0.5) : a
}
const clamp = T.MathUtils.clamp
function pointer(e) {
  return new T.Vector2(e.clientX, e.clientY)
}
function pointAt(e) {
  mouse.set((e.clientX * 2) / innerWidth - 1, 1 - (e.clientY * 2) / innerHeight)
}
canvas.oncontextmenu = (e) => e.preventDefault()
canvas.onpointerdown = (e) => {
  if (pointers.size >= 2) return
  canvas.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId, pointer(e))
  gesture()
  rotating = mode === 2 || pointers.size === 2 || e.button !== 0 || score === 100
  spraying = !rotating
  if (spraying) {
    pointAt(e)
    prepareAudio()
    playToolSound(SHOWER)
    wash(0.095)
  } else stopToolSound()
}
canvas.onpointermove = (e) => {
  if (!pointers.has(e.pointerId)) return
  pointers.set(e.pointerId, pointer(e))
  if (spraying) {
    pointAt(e)
    return
  }
  const last = previous,
    old = spacing
  gesture()
  turn = 0
  angle += ((previous.x - last.x) * 5) / Math.min(innerWidth, innerHeight)
  pitch = clamp(pitch + ((previous.y - last.y) * 3) / innerHeight, 0.04, 1.29)
  if (old && spacing) zoom = clamp((zoom * spacing) / old, 0.8, 1.63)
}
function release(e) {
  if (!pointers.delete(e.pointerId)) return
  if (pointers.size) gesture()
  else stop()
}
for (const event of ['pointerup', 'pointercancel', 'lostpointercapture'])
  canvas.addEventListener(event, release)
canvas.addEventListener('touchend', prepareAudio, { passive: true })
canvas.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault()
    zoom = clamp(zoom * Math.exp(-e.deltaY * 0.0011), 0.8, 1.63)
  },
  { passive: false },
)
window.addEventListener('resize', resize)
window.addEventListener('blur', stop)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stop()
})
function wash(dt) {
  ray.setFromCamera(mouse, camera)
  const hit = ray.intersectObject(cat.surface, false)[0]
  if (!hit) {
    const floorDistance = ray.ray.direction.y < 0 ? -ray.ray.origin.y / ray.ray.direction.y : Infinity
    ray.ray.at(Math.min(8.5 / zoom, floorDistance), aim)
    return
  }
  aim.copy(hit.point)
  const p = cat.root.worldToLocal(hit.point)
  cat.field.wash(p.toArray(), mode === 1 ? 0.69 : 0.424, dt * (mode === 1 ? 2.45 : 5.7))
  cat.dirt.needsUpdate = true
  update()
}
function frame(ms) {
  requestAnimationFrame(frame)
  if (fence) {
    if (gl.clientWaitSync(fence, 0, 0) === gl.TIMEOUT_EXPIRED) return
    gl.deleteSync(fence)
  }
  const dt = Math.min(0.12, (ms - oldTime) / 1000)
  oldTime = ms
  const step = turn * (1 - Math.exp(-dt * 11))
  angle += step
  turn -= step
  positionCamera()
  if (spraying) wash(dt)
  else aim.set(0, 0.94, 0)
  cat.surface.material.uniforms.time.value = ms / 1000
  const blink = clamp(Math.abs(((ms / 1000) % 5.2) - 4.8) * 11, 0.045, 1)
  for (const eye of cat.eyes) eye.scale.y = blink
  spray(ms / 1000, aim, mode === 1, spraying, mode !== 2 && score < 100 && !rotating, mouse.x)
  background()
  renderer.render(scene, camera)
  $('#load')?.remove()
  fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
}
resize()
show(0)
requestAnimationFrame(frame)
