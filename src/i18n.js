import './language.css'
import { languages, chooseLanguage } from './locale.js'
import ru from 'flag-icons/flags/4x3/ru.svg'
import be from 'flag-icons/flags/4x3/by.svg'
import uk from 'flag-icons/flags/4x3/ua.svg'
import ba from './flags/ba.svg'
import tt from './flags/tt.svg'
import kk from 'flag-icons/flags/4x3/kz.svg'
import en from 'flag-icons/flags/4x3/gb.svg'
import zh from 'flag-icons/flags/4x3/cn.svg'
import ja from 'flag-icons/flags/4x3/jp.svg'
import ko from 'flag-icons/flags/4x3/kr.svg'

const flags = { ru, be, uk, ba, tt, kk, en, zh, ja, ko }
const locales = import.meta.glob('./locales/*.json', { eager: true, import: 'default' })
const messages = (code) => locales[`./locales/${code}.json`]
const storageKey = 'catty.language'
function preferredLanguage() {
  let saved
  try {
    saved = localStorage.getItem(storageKey)
  } catch {
    /* Private browsing */
  }
  return chooseLanguage(
    saved,
    navigator.languages?.length ? navigator.languages : [navigator.language || 'en'],
  )
}
export let text
export const format = (key, values) => text[key].replace(/\{(\w+)\}/g, (_, name) => values[name])
const listeners = []
export function onLanguageChange(fn) {
  listeners.push(fn)
}

const trigger = document.querySelector('#language')
const menu = document.createElement('dialog')
menu.id = 'languages'
menu.setAttribute('aria-labelledby', 'language-heading')
menu.innerHTML =
  '<h2 id="language-heading" data-i18n="language"></h2><button class="dismiss" data-label="close">×</button><div class="choices"></div>'
document.body.appendChild(menu)
const choices = menu.querySelector('.choices')
for (const code of languages) {
  const button = document.createElement('button')
  button.lang = code
  const flag = new Image()
  flag.alt = ''
  flag.src = flags[code]
  button.append(flag, messages(code).native)
  button.onclick = () => {
    menu.close()
    try {
      localStorage.setItem(storageKey, code)
    } catch {
      /* Still switch this page. */
    }
    apply(code)
  }
  choices.appendChild(button)
}
trigger.onclick = () => {
  menu.showModal()
  choices.querySelector('[aria-pressed=true]').focus()
}
menu.querySelector('.dismiss').onclick = () => menu.close()
menu.onclick = (event) => {
  if (event.target !== menu) return
  const rect = menu.getBoundingClientRect()
  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
    menu.close()
}

function apply(code) {
  text = messages(code)
  document.documentElement.lang = code
  trigger.querySelector('img').src = flags[code]
  trigger.title = text.language + ' · ' + text.native
  trigger.setAttribute('aria-label', trigger.title)
  for (const button of choices.children) button.setAttribute('aria-pressed', String(button.lang === code))
  // Replace only the label, keeping icons, progress meters and their listeners intact.
  for (const el of document.querySelectorAll('[data-i18n]')) {
    const node = [...el.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.data.trim())
    if (node) node.data = text[el.dataset.i18n]
    else el.append(text[el.dataset.i18n])
  }
  for (const el of document.querySelectorAll('[data-label]')) {
    const label = text[el.dataset.label]
    el.setAttribute('aria-label', label)
    if (el.hasAttribute('title')) el.title = label
  }
  for (const el of document.querySelectorAll('[data-alt]')) el.alt = text[el.dataset.alt]
  const [first, second] = text.brand.split('~')
  const brand = document.querySelector('h1 span')
  if (brand) {
    brand.firstChild.data = first
    brand.querySelector('b').textContent = second
    brand.dataset.text = first + second
  }
  document.title = first + second + ' · ' + text[document.body.dataset.page]
  const description = document.querySelector('meta[name=description]')
  if (description) description.content = text.classicTag + ' · ' + text.gardenTag
  for (const fn of listeners) fn()
}

apply(preferredLanguage())
window.addEventListener('pageshow', (event) => {
  if (!event.persisted) return
  const code = preferredLanguage()
  if (code !== document.documentElement.lang) apply(code)
})
