import { spots, cats } from './cat'
import { tone, chime, enabled, toggle } from './audio'
import { min, max } from './model'

const $ = (s) => document.querySelector(s)
const buttons = [...document.querySelectorAll('.tools button')]
const prompts = ['Намыль пятнышки губкой', 'Смой пену душем', 'Высуши капли феном', 'Расчеши шёрстку']
const dialog = $('dialog')
const fresh = () => ({ step: 0, points: spots.map(() => 0), tool: 0 })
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
    const { step, points, tool } = state
    const p = step === 4 ? 100 : Math.floor(25 * (step + points.reduce((s, x) => s + x, 0) / points.length))
    $('output').textContent = p + '%'
    $('.track div').style.width = p + '%'
    $('#name').textContent = cats[id].name
    buttons.forEach((b, i) => {
      b.setAttribute('aria-pressed', String(tool === i && step < 4))
      b.classList.toggle('checked', i < step)
    })
  }
  function switchCat(dir, restart = false) {
    clearTimeout(winTimeout)
    if (dialog.open) dialog.close()
    stop()
    id = (id + dir + cats.length) % cats.length
    if (restart) rounds[id] = fresh()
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
      : 'Проведи губкой по пятнышкам. Затем смой пену душем, высуши капли феном и расчеши шёрстку. Инструменты меняются сами.'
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
  buttons.forEach((b, i) => {
    b.addEventListener('pointerdown', (e) => {
      if (state.step !== i || dragId != null || e.button !== 0) return
      canvas.setPointerCapture(e.pointerId)
      dragId = e.pointerId
      state.tool = i
      hint(prompts[i])
      move(e)
      pointer.down = true
      update()
    })
    b.onclick = () => {
      if (state.step === 4) return pop(true)
      tone(461 + i * 52, 0.12)
      state.tool = state.step
      hint(prompts[state.step])
      update()
    }
  })
  function advance() {
    state.step++
    state.tool = state.step
    state.points.fill(0)
    chime(state.step === 4)
    if (state.step === 4) {
      stop()
      hint()
      winTimeout = setTimeout(() => pop(true), 1150)
    } else hint(prompts[state.step], 1610)
  }
  function wash(x, y, effort) {
    const { points, step, tool } = state
    if (tool !== step || step === 4) return
    let touched = false
    if (step === 3) {
      if (onCat(x, y)) {
        points.fill(min(1, points[0] + effort * 0.146))
        touched = true
      }
    } else {
      spots.forEach(([a, b, r], i) => {
        const dist = Math.hypot(x - a, y - b - 1.031)
        if (dist > r + 0.583 || points[i] >= 1) return
        const weight = min(1, (r + 0.723 - dist) * 2)
        points[i] = min(1, points[i] + effort * weight)
        touched = true
      })
    }
    if (!touched) return
    if ($('#hint').textContent) hint()
    if (points.every((x) => x >= 1)) advance()
    else if (performance.now() - lastAudio > 142) {
      lastAudio = performance.now()
      tone([401, 538, 279, 731][step] + Math.random() * 180, 0.104, 0, step === 1 ? 391 : 864)
    }
    update()
  }
  function onCat(x, y) {
    return (x / 2.63) ** 2 + ((y - 1.027) / 2.07) ** 2 < 1 || (Math.abs(x) < 1.86 && y < 0.24 && y > -1.987)
  }
  function move(e) {
    if (dragId != null && dragId !== e.pointerId) return
    const x = ((e.clientX / innerWidth) * 2 - 1) * camera.right
    const y = (1 - (e.clientY / innerHeight) * 2) * camera.top
    const dx = x - pointer.x,
      dy = y - pointer.y
    if (pointer.down) {
      const dist = Math.hypot(dx, dy),
        n = Math.ceil(dist / 0.089),
        oldStep = state.step
      for (let i = 1; i <= n && state.step === oldStep; i++) {
        wash(pointer.x + (dx * i) / n, pointer.y + (dy * i) / n, (dist / n) * 0.635)
      }
    }
    pointer.x = x
    pointer.y = y
    pointer.visible = state.step !== 4 && (pointer.down || (onCat(x, y) && e.pointerType !== 'touch'))
    canvas.style.cursor = pointer.visible ? 'none' : 'default'
  }
  function stop() {
    dragId = null
    pointer.down = pointer.visible = false
    canvas.style.cursor = 'default'
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (dragId != null || e.button !== 0) return
    if (state.step === 4) {
      pop(true)
      return
    }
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
    if (!onCat(pointer.x, pointer.y)) hint(prompts[state.step])
    else hint()
    wash(pointer.x, pointer.y, 0.51)
  })
  canvas.addEventListener('pointermove', move)
  canvas.addEventListener('pointerup', (e) => {
    if (e.pointerId === dragId) {
      move(e)
      stop()
      if (e.pointerType === 'mouse') move(e)
    }
  })
  canvas.addEventListener('pointercancel', stop)
  canvas.addEventListener('pointerleave', () => {
    if (!pointer.down) stop()
  })
  window.addEventListener('blur', stop)
  window.addEventListener('keydown', (e) => {
    if (dialog.open) return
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
