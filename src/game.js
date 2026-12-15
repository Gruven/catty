import { text, format, onLanguageChange } from './i18n'
import { spots, cats } from './cat'
import { tone, chime, enabled, toggle, prepareAudio, playToolSound, stopToolSound } from './audio'
import { haptics } from './haptics'
import { startRound, applyTool, onCat, nextTool, nearestSpot, catNavigation } from './care'

const $ = (s) => document.querySelector(s)
const buttons = [...document.querySelectorAll('.tools button')]
const prompts = ['soap', 'rinse', 'dry', 'comb']
const tips = ['soapHere', 'rinseHere', 'dryHere', 'combHere']
const meters = buttons.map((button) => button.appendChild(document.createElement('span')))
const toolName = (i) => text[buttons[i].dataset.i18n]
const dialog = $('dialog')
const fresh = () => startRound(spots)
export function game(canvas, camera, change, playDuck) {
  let rounds = cats.map(fresh)
  let navigation
  let id = 0,
    state = rounds[0],
    hintTimeout,
    dragId
  const pointer = { x: 0, y: 0, down: false, visible: false }
  function hint(text = '', duration = 1920) {
    clearTimeout(hintTimeout)
    $('#hint').textContent = text
    $('.switch').style.visibility = text ? 'hidden' : ''
    if (text) hintTimeout = setTimeout(() => hint(), duration)
  }
  function update(refreshLabels = false) {
    const { tasks, tool } = state
    const p = Math.floor(25 * tasks.reduce((sum, task) => sum + task.fraction, 0))
    $('output').textContent = p + '%'
    $('.track div').style.width = p + '%'
    buttons.forEach((b, i) => {
      const percent = Math.floor(tasks[i].fraction * 100)
      const active = String(!state.done && tool === i)
      if (b.getAttribute('aria-pressed') !== active) b.setAttribute('aria-pressed', active)
      if (!refreshLabels && meters[i].style.getPropertyValue('--filled') === percent + '%') return
      b.classList.toggle('checked', percent === 100)
      b.setAttribute('aria-label', toolName(i) + ', ' + percent + '%')
      meters[i].style.setProperty('--filled', percent + '%')
    })
  }
  function updateNavigation() {
    navigation = catNavigation(rounds, id)
    $('.switch').classList.toggle('highlight', navigation.highlight)
    $('#name').textContent = text.classicNames[id]
    $('#number').textContent = state.done
      ? format('count', { n: navigation.clean, total: cats.length })
      : id + 1 + ' / ' + cats.length
    $('#prev').setAttribute('aria-label', text.previous + ' — ' + text.classicNames[navigation.previous])
    $('#next').setAttribute('aria-label', text.next + ' — ' + text.classicNames[navigation.next])
  }
  function showCat(index) {
    if (dialog.open) dialog.close()
    stop()
    if (index !== id) change(index)
    id = index
    state = rounds[id]
    hint()
    tone(411, 0.19, 0, 718)
    updateNavigation()
    update()
  }
  function restart() {
    rounds = cats.map(fresh)
    showCat(0)
  }
  function pop(win) {
    if (win && !navigation.finished) return
    stop()
    hint()
    $('dialog h2').textContent = win ? text.win : text.help
    $('#description').textContent = win ? format('thanks', { total: cats.length }) : text.classicHelp
    $('#ok').textContent = win ? text.again : text.play
    $('#ok').onclick = win ? restart : () => dialog.close()
    if (!dialog.open) dialog.showModal()
  }
  $('#prev').onclick = () => showCat(navigation.previous)
  $('#next').onclick = () => showCat(navigation.next)
  $('#help').onclick = () => pop(false)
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
    $('#sound').setAttribute('aria-label', enabled ? text.soundOff : text.soundOn)
    $('#waves').setAttribute('d', enabled ? 'M16 9q2 3 0 6M19 6q5 6 0 12' : 'M16 10l5 5M21 10l-5 5')
  }
  const vibration = haptics(navigator)
  const vibrationButton = $('#vibration')
  vibrationButton.hidden = !vibration.supported
  vibrationButton.onclick = () => {
    const on = vibration.toggle()
    vibrationButton.setAttribute('aria-pressed', String(on))
    vibrationButton.title = on ? text.vibrateOff : text.vibrateOn
  }
  function stopFeedback() {
    stopToolSound()
    vibration.stop()
  }
  function selectTool(i) {
    if (state.done) {
      if (navigation.finished) pop(true)
      return
    }
    if (state.tool !== i) stopFeedback()
    state.tool = i
    tone(461 + i * 52, 0.12)
    const ready = spots.map((_, spot) => nextTool(state, spot))
    if (ready.includes(i)) hint(text[prompts[i]], 1200)
    else hint(format('suggest', { tool: toolName(Math.max(...ready)) }), 1400)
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
          hint(needed < 0 ? text.cleanHere : text[tips[needed]])
        }
      }
      return false
    }
    if ($('#hint').textContent) hint()
    if (tasks[tool].fraction === 1) {
      stopFeedback()
      chime(state.done)
      if (state.done) {
        stop()
        updateNavigation()
        if (navigation.finished) pop(true)
      } else {
        hint(format('doneTool', { tool: toolName(tool) }), 1700)
      }
    } else {
      playToolSound(tool)
      vibration.pulse(tool, performance.now())
    }
    update()
    return true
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
    pointer.visible = !state.done && (pointer.down || (onCat(x, y) && e.pointerType !== 'touch'))
    canvas.style.cursor = pointer.visible ? 'none' : 'default'
  }
  function stop() {
    stopFeedback()
    dragId = null
    pointer.down = pointer.visible = false
    canvas.style.cursor = 'default'
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (dragId != null || e.button !== 0) return
    prepareAudio()
    canvas.setPointerCapture(e.pointerId)
    dragId = e.pointerId
    move(e)
    if (playDuck(pointer.x, pointer.y)) {
      tone(663, 0.113, 0, 408)
      tone(871, 0.12, 0.124, 492)
      stop()
      return
    }
    hint()
    if (state.done) {
      stop()
      if (navigation.finished) pop(true)
      return
    }
    pointer.down = pointer.visible = true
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
  function cancel(e) {
    if (dragId === e.pointerId) stop()
  }
  canvas.addEventListener('pointercancel', cancel)
  canvas.addEventListener('lostpointercapture', cancel)
  canvas.addEventListener('touchend', prepareAudio, { passive: true })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop()
  })
  canvas.addEventListener('pointerleave', () => {
    if (!pointer.down) stop()
  })
  window.addEventListener('blur', stop)
  window.addEventListener('keydown', (e) => {
    if ($('dialog[open]') || e.ctrlKey || e.metaKey || e.altKey) return
    if (e.key === 'ArrowRight') showCat(navigation.next)
    if (e.key === 'ArrowLeft') showCat(navigation.previous)
    if (/^[1-4]$/.test(e.key)) buttons[+e.key - 1].click()
  })
  function refreshLanguage() {
    hint()
    updateNavigation()
    $('#sound').setAttribute('aria-label', enabled ? text.soundOff : text.soundOn)
    vibrationButton.title =
      vibrationButton.getAttribute('aria-pressed') === 'true' ? text.vibrateOff : text.vibrateOn
    update(true)
  }
  $('#language').addEventListener('click', stop)
  onLanguageChange(refreshLanguage)
  refreshLanguage()
  return function tick(dt) {
    if (pointer.down && !wash(pointer.x, pointer.y, dt * 1.713)) stopFeedback()
    return { state, pointer }
  }
}
