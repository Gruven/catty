import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chooseLanguage, languages } from '../src/locale.js'
import { cats } from '../src/cat.js'
import { cats as garden } from '../src/garden/cats.js'

test('language follows the browser in order, unless explicitly saved', () => {
  for (const code of languages) assert.equal(chooseLanguage(null, ['de-DE', code + '-XX', 'en']), code)
  assert.equal(chooseLanguage('fr', ['zh-Hant-TW', 'ru']), 'zh')
  assert.equal(chooseLanguage('kk', ['en-US']), 'kk')
  assert.equal(chooseLanguage(null, ['fr', 'de']), 'en')
  assert.equal(chooseLanguage(null, []), 'en')
})

const load = (code) => JSON.parse(readFileSync(new URL('../src/locales/' + code + '.json', import.meta.url)))
const base = load('ru')
const parameters = (str) => str.match(/\{\w+\}/g)?.sort() ?? []
test('all translations include each message, placeholder, cat and breed', () => {
  for (const code of languages) {
    const data = load(code)
    assert.deepEqual(Object.keys(data).sort(), Object.keys(base).sort(), code)
    assert.equal(data.brand.split('~').length, 2)
    assert.equal(data.classicNames.length, cats.length)
    assert.equal(data.gardenNames.length, garden.length)
    assert.equal(data.breeds.length, garden.length)
    for (const [key, value] of Object.entries(data)) {
      if (Array.isArray(value)) {
        assert.ok(value.every((v) => v.trim()))
        assert.equal(new Set(value).size, value.length)
      } else {
        assert.ok(value.trim(), code + ' ' + key)
        assert.deepEqual(parameters(value), parameters(base[key]), code + ' ' + key)
      }
    }
  }
})

test('each README links all languages, both games and the audio credits', () => {
  const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8')
  const links = (content) => new Set(Array.from(content.matchAll(/\]\(([^)]+)\)/g), (match) => match[1]))
  const main = read('README.md')
  const expected = links(main)
  assert.equal(main, read('README.ru.md'))
  for (const code of languages) {
    const file = 'README.' + code + '.md'
    assert.ok(expected.has(file))
    const page = read(file)
    assert.deepEqual(links(page), expected, file)
    for (const name of load(code).gardenNames) assert.ok(page.includes(name), file + ' ' + name)
    for (const command of ['npm ci', 'npm run dev', 'npm run build', 'npm run preview', 'npm test'])
      assert.ok(page.includes(command), file)
  }
})
