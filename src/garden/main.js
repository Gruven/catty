import { text, format, onLanguageChange } from '../i18n'
import * as T from 'three'
import { makeCat, cats } from './cat'
import { gardenView } from './garden'
import { hose } from './hose'
import { disposeModel, vec } from '../model'
import { playToolSound, stopToolSound, prepareAudio, chime, toggle, enabled, tone } from '../audio'
import { SPONGE, SHOWER as WATER_SOUND, DRYER as FAN_SOUND, catNavigation } from '../care'
import { FOAM, JET, SHOWER, DRYER, TURN } from './mud'
import { voice, quiet } from './voices'
const sounds = [SPONGE, WATER_SOUND, WATER_SOUND, FAN_SOUND]

const $ = (s) => document.querySelector(s)
const canvas = $('canvas'),
  dialog = $('dialog')
const gl = canvas.getContext('webgl2', { antialias: true, alpha: false })
if (!gl) {
  $('#load').textContent = text.webgl
  throw new Error('WebGL 2 unavailable')
}
const renderer = new T.WebGLRenderer({ canvas, context: gl })
let fence
const scene = new T.Scene()
const camera = new T.PerspectiveCamera(36, 1, 0.05, 60)
const ray = new T.Raycaster()
ray.firstHitOnly = true
const target = vec(0, 1.52, 0),
  aim = vec(),
  mouse = new T.Vector2()
// Retain the wash state of every cat, but only two detailed meshes at once.
const baths = cats.map(() => ({ mode: FOAM, field: null }))
const models = new Map()
const roster = $('#roster')
const identity = $('.identity')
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
  completed = false,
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
function guidance() {
  const field = cat.field
  if (completed) return text.dryDone
  if (mode === TURN) return text.rotate
  if (field.percent === 100 && field.foam === 0) return mode === DRYER ? text.dryAll : text.dryNow
  if (mode === DRYER) return field.percent === 100 ? text.rinseFirst : text.stillDirty
  if (mode === FOAM) return field.foam > 75 ? text.rinseNow : field.foam > 22 ? text.otherSide : text.cover
  if (field.percent === 100) return text.residue
  if (!field.foam) return text.faster
  return field.percent > 35 ? text.find : text.rinseDirt
}
function select(i) {
  stop()
  mode = i
  modes.forEach((b, k) => b.setAttribute('aria-pressed', String(i === k)))
  canvas.style.cursor = i === TURN ? 'grab' : 'crosshair'
  hint(guidance())
}
const indicators = ['foam', 'clean', 'wet'].map((id) => ({
  output: $('#' + id + ' output'),
  bar: $('#' + id + ' .meter div'),
}))
function update(switched = false) {
  const { field } = cat
  const wasDone = completed
  completed = field.done
  const readings = [field.foam, field.percent, field.wet]
  indicators.forEach(({ output, bar }, i) => {
    const value = readings[i] + '%'
    if (output.textContent === value) return
    output.textContent = value
    bar.style.width = value
  })
  const message = guidance()
  if ($('#hint').textContent !== message) hint(message)
  if (!switched && completed === wasDone) return
  navigation = catNavigation(
    baths.map(({ field }) => ({ done: !!field?.done })),
    index,
  )
  refreshIdentity()
  $('.cats').classList.toggle('won', navigation.highlight)
  $('footer').classList.toggle('won', completed)
  if (completed) {
    stop()
    if (!switched) {
      cat.react.finish(performance.now() / 1000)
      chime(true)
    }
    if (navigation.finished) $('#victory').showModal()
  }
}
function show(i) {
  quiet()
  stop()
  if (cat) {
    baths[index].mode = mode
    scene.remove(cat.root)
  }
  index = (i + cats.length) % cats.length
  const bath = baths[index]
  cat = models.get(index)
  if (cat) {
    models.delete(index)
  } else {
    if (models.size === 2) {
      const [oldest, retired] = models.entries().next().value
      disposeModel(retired.root)
      retired.dirt.dispose()
      models.delete(oldest)
    }
    cat = makeCat(index, Math.random, bath.field)
    bath.field = cat.field
  }
  models.set(index, cat)
  scene.add(cat.root)
  angle = -0.91
  pitch = 0.219
  turn = 0
  zoom = 1
  positionCamera()
  select(bath.mode)
  update(true)
}
function refreshIdentity() {
  $('#next').setAttribute('aria-label', text.next + ' — ' + text.gardenNames[navigation.next])
  $('#prev').setAttribute('aria-label', text.previous + ' — ' + text.gardenNames[navigation.previous])
  const name = text.gardenNames[index]
  const breed = text.breeds[index]
  $('.cats strong').textContent = name
  $('.cats small').textContent = breed
  identity.setAttribute(
    'aria-label',
    [text.chooseCat, name, breed, index + 1 + ' / ' + cats.length].join(', '),
  )
}
const cards = cats.map((_, i) => {
  const card = document.createElement('button')
  const photo = document.createElement('span')
  photo.style.backgroundPosition = `${((i % 4) * 100) / 3}% ${Math.floor(i / 4) * 50}%`
  const label = document.createElement('strong')
  const subtitle = document.createElement('small')
  card.append(photo, label, subtitle)
  card.onclick = () => {
    roster.close()
    if (i !== index) show(i)
  }
  $('#portraits').append(card)
  return card
})
function refreshLanguage() {
  cards.forEach((card, i) => {
    card.querySelector('strong').textContent = text.gardenNames[i]
    card.querySelector('small').textContent = text.breeds[i]
  })
  $('#sound').setAttribute('aria-label', enabled ? text.soundOff : text.soundOn)
  if (cat) {
    refreshIdentity()
    hint(guidance())
  }
}
$('#language').addEventListener('click', () => {
  stop()
  quiet()
})
onLanguageChange(refreshLanguage)
refreshLanguage()
identity.onclick = () => {
  stop()
  quiet()
  $('#count').textContent = format('count', { n: navigation.clean, total: cats.length })
  cards.forEach((card, i) => {
    const clean = baths[i].field?.done
    card.setAttribute('aria-current', String(i === index))
    card.setAttribute(
      'aria-label',
      [text.gardenNames[i], text.breeds[i], clean && text.cleanDry].filter(Boolean).join(', '),
    )
    card.classList.toggle('clean', !!clean)
  })
  roster.showModal()
  cards[index].focus()
}
$('#dismiss').onclick = () => roster.close()
$('#prev').onclick = () => show(navigation.previous)
$('#next').onclick = () => show(navigation.next)
$('#help').onclick = () => {
  stop()
  dialog.showModal()
}
$('#close').onclick = $('#ok').onclick = () => dialog.close()
$('#victory').addEventListener('cancel', () => hint(text.allDone))
$('#again').onclick = () => {
  $('#victory').close()
  for (const bath of baths) {
    bath.mode = FOAM
    bath.field.reset()
  }
  for (const model of models.values()) model.dirt.needsUpdate = true
  mode = FOAM
  show(0)
}
$('#sound').onclick = () => {
  toggle()
  $('#sound').setAttribute('aria-label', enabled ? text.soundOff : text.soundOn)
  $('#waves').setAttribute('d', enabled ? 'M16 9q2 3 0 6M19 6q5 6 0 12' : 'M16 10l5 5M21 10l-5 5')
  if (spraying && enabled) playToolSound(sounds[mode])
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
  if (['1', '2', '3', '4', '5'].includes(e.key)) select(+e.key - 1)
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
  rotating = mode === TURN || pointers.size === 2 || e.button !== 0 || completed
  spraying = !rotating
  if (spraying) {
    pointAt(e)
    prepareAudio()
    playToolSound(sounds[mode])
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
window.addEventListener('blur', () => {
  stop()
  quiet()
})
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stop()
    quiet()
  }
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
  const time = performance.now() / 1000
  cat.field.apply(p.toArray(), mode, dt)
  const cue = cat.react.contact(p, time, mode)
  voice(cat, cats[index], time, cue)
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
  cat.react.frame(ms / 1000, dt, canvas.height)
  spray(ms / 1000, aim, mode, spraying, mode !== TURN && !completed && !rotating, mouse.x)
  background()
  renderer.render(scene, camera)
  $('#load')?.remove()
  fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
}
resize()
show(0)
requestAnimationFrame(frame)
