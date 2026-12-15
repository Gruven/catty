import { spots, cats } from './cat'
import { tone, chime, enabled, toggle } from './audio'
import { startRound, applyTool, onCat, nextTool, nearestSpot } from './care'

const $ = (s) => document.querySelector(s)
const buttons = [...document.querySelectorAll('.tools button')]
const prompts = ['Намыль пятнышки', 'Смой пену', 'Высуши капли', 'Расчеши там, где звёздочки']
const tips = [
  'Сначала намыль это пятнышко',
  'Здесь пора смыть пену',
  'Здесь пора высушить шёрстку',
  'Здесь пора взять щётку',
]
const meters = buttons.map((button) => button.appendChild(document.createElement('span')))
const names = buttons.map((button) => button.textContent.trim())
const dialog = $('dialog')
const fresh = () => startRound(spots)
const rounds = cats.map(fresh)
export function game(canvas, camera, change, playDuck) {
  let id = 0,
    state = rounds[0],
    lastAudio = 0,
    hintTimeout,
    winTimeout,
    dragId
  const pointer = { x: 0, y: 0, down: false, visible: false }
  function hint(text = '', duration = 1920) {
    clearTimeout(hintTimeout)
    $('#hint').textContent = text
    $('.switch').style.visibility = text ? 'hidden' : ''
    if (text) hintTimeout = setTimeout(() => hint(), duration)
  }
  function update() {
    const { tasks, tool } = state
    const p = Math.floor(25 * tasks.reduce((sum, task) => sum + task.fraction, 0))
    $('output').textContent = p + '%'
    $('.track div').style.width = p + '%'
    if ($('#name').textContent !== cats[id].name || !$('#number').textContent) {
      $('#name').textContent = cats[id].name
      $('#number').textContent = id + 1 + ' / ' + cats.length
    }
    buttons.forEach((b, i) => {
      const percent = Math.floor(tasks[i].fraction * 100)
      const active = String(tool === i)
      if (b.getAttribute('aria-pressed') !== active) b.setAttribute('aria-pressed', active)
      if (meters[i].style.getPropertyValue('--filled') === percent + '%') return
      b.classList.toggle('checked', percent === 100)
      b.setAttribute('aria-label', names[i] + ', ' + percent + '%')
      meters[i].style.setProperty('--filled', percent + '%')
    })
  }
  function switchCat(dir, restart = false) {
    clearTimeout(winTimeout)
    if (dialog.open) dialog.close()
    stop()
    id = (id + dir + cats.length) % cats.length
    if (restart && rounds[id].done) rounds[id] = fresh()
    state = rounds[id]
    if (dir) change(id)
    hint()
    tone(411, 0.19, 0, 718)
    update()
  }
  function pop(win) {
    clearTimeout(winTimeout)
    stop()
    hint()
    $('dialog h2').textContent = win ? cats[id].name + ' сияет!' : 'Как играть'
    $('#description').textContent = win
      ? 'Шёрстка чистая и пушистая. Искупаем ещё одного котика?'
      : 'Выбери любое пятнышко. Намыль его губкой, смой пену душем, высуши капли феном и проведи щёткой по звёздочке. Можешь менять инструменты и переходить к другим пятнышкам в любой момент.'
    $('#ok').textContent = win ? 'Следующий котик' : 'Играть'
    $('#again').hidden = !win
    $('#ok').onclick = () => (win ? switchCat(1, true) : dialog.close())
    if (!dialog.open) dialog.showModal()
  }
  $('#prev').onclick = () => switchCat(-1)
  $('#next').onclick = () => switchCat(1)
  $('#help').onclick = () => pop(false)
  $('#again').onclick = () => switchCat(0, true)
  $('#close').onclick = () => dialog.close()
  dialog.addEventListener('click', (e) => {
    const { left, top, right, bottom } = dialog.getBoundingClientRect()
    if (
      e.target === dialog &&
      (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom)
    )
      dialog.close()
  })
  $('#sound').onclick = () => {
    toggle()
    $('#sound').setAttribute('aria-label', enabled ? 'Выключить звук' : 'Включить звук')
    $('#waves').setAttribute('d', enabled ? 'M16 9q2 3 0 6M19 6q5 6 0 12' : 'M16 10l5 5M21 10l-5 5')
  }
  function selectTool(i) {
    if (state.done) return pop(true)
    state.tool = i
    tone(461 + i * 52, 0.12)
    const ready = spots.map((_, spot) => nextTool(state, spot))
    if (ready.includes(i)) hint(prompts[i], 1200)
    else hint('Сейчас подойдёт «' + names[Math.max(...ready)] + '»', 1400)
    update()
  }
  buttons.forEach((button, i) => {
    button.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return
      selectTool(i)
      // A second finger can switch the tool without interrupting an active stroke.
      if (dragId != null || state.done) return
      canvas.setPointerCapture(e.pointerId)
      dragId = e.pointerId
      move(e)
      pointer.down = true
    })
    button.addEventListener('click', (e) => {
      if (e.detail === 0) selectTool(i)
    })
  })

  function wash(x, y, effort, press = false) {
    const { tool, tasks } = state
    const changed = applyTool(state, spots, x, y, effort)
    if (!changed) {
      if (press) {
        const index = nearestSpot(spots, x, y)
        if (index !== -1) {
          const needed = nextTool(state, index)
          hint(needed < 0 ? 'Тут уже чисто!' : tips[needed])
        }
      }
      return
    }
    if ($('#hint').textContent) hint()
    if (tasks[tool].fraction === 1) {
      chime(state.done)
      if (state.done) {
        stop()
        winTimeout = setTimeout(() => pop(true), 1150)
      } else {
        hint(names[tool] + ' ✓  Выбери другой инструмент', 1700)
      }
    } else if (performance.now() - lastAudio > 142) {
      lastAudio = performance.now()
      tone([401, 538, 279, 731][tool] + Math.random() * 180, 0.104, 0, tool === 1 ? 391 : 864)
    }
    update()
  }
  function move(e) {
    if (dragId != null && dragId !== e.pointerId) return
    const x = ((e.clientX / innerWidth) * 2 - 1) * camera.right
    const y = (1 - (e.clientY / innerHeight) * 2) * camera.top
    const dx = x - pointer.x,
      dy = y - pointer.y
    if (pointer.down) {
      const dist = Math.hypot(dx, dy),
        n = Math.ceil(dist / 0.089)
      for (let i = 1; i <= n && pointer.down; i++) {
        wash(pointer.x + (dx * i) / n, pointer.y + (dy * i) / n, (dist / n) * 0.635)
      }
    }
    pointer.x = x
    pointer.y = y
    pointer.visible = pointer.down || (onCat(x, y) && e.pointerType !== 'touch')
    canvas.style.cursor = pointer.visible ? 'none' : 'default'
  }
  function stop() {
    dragId = null
    pointer.down = pointer.visible = false
    canvas.style.cursor = 'default'
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (dragId != null || e.button !== 0) return
    canvas.setPointerCapture(e.pointerId)
    dragId = e.pointerId
    move(e)
    if (playDuck(pointer.x, pointer.y)) {
      tone(663, 0.113, 0, 408)
      tone(871, 0.12, 0.124, 492)
      stop()
      return
    }
    pointer.down = pointer.visible = true
    hint()
    if (state.done) return pop(true)
    wash(pointer.x, pointer.y, 0.51, true)
  })
  canvas.addEventListener('pointermove', move)
  canvas.addEventListener('pointerup', (e) => {
    if (e.pointerId === dragId) {
      move(e)
      stop()
      if (e.pointerType === 'mouse') move(e)
    }
  })
  canvas.addEventListener('pointercancel', (e) => {
    if (dragId === e.pointerId) stop()
  })
  canvas.addEventListener('pointerleave', () => {
    if (!pointer.down) stop()
  })
  window.addEventListener('blur', stop)
  window.addEventListener('keydown', (e) => {
    if (dialog.open || e.ctrlKey || e.metaKey || e.altKey) return
    if (e.key === 'ArrowRight') switchCat(1)
    if (e.key === 'ArrowLeft') switchCat(-1)
    if (/^[1-4]$/.test(e.key)) buttons[+e.key - 1].click()
  })
  update()
  return function tick(dt) {
    if (pointer.down) wash(pointer.x, pointer.y, dt * 1.713)
    return { state, pointer }
  }
}
