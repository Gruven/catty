import test from 'node:test'
import { cats } from '../src/cat.js'
import assert from 'node:assert/strict'
import {
  catNavigation,
  startRound,
  applyTool,
  nextTool,
  foam,
  water,
  SPONGE,
  SHOWER,
  DRYER,
  BRUSH,
} from '../src/care.js'

const spots = Array.from({ length: 6 }, (_, i) => [i * 2, 0, 0.3])

function use(round, tool, spot, effort = 10) {
  round.tool = tool
  return applyTool(round, spots, spots[spot][0], 1.031, effort)
}

test('one spot can be finished while the others are dirty or partly washed', () => {
  const cat = startRound(spots)
  assert.equal(use(cat, SHOWER, 0), false)
  use(cat, SPONGE, 1, 0.5)
  assert.equal(use(cat, SHOWER, 1), false)
  use(cat, SPONGE, 0)
  assert.equal(foam(cat, 0), 1)
  assert.equal(use(cat, DRYER, 0), false)
  use(cat, SHOWER, 0)
  assert.equal(water(cat, 0), 1)
  assert.equal(foam(cat, 0), 0)
  assert.equal(use(cat, BRUSH, 0), false)
  use(cat, DRYER, 0)
  assert.equal(water(cat, 0), 0)
  use(cat, BRUSH, 0)
  assert.equal(nextTool(cat, 0), -1)
  assert.equal(cat.done, false)
  assert.equal(foam(cat, 1), 0.25)
  assert.equal(foam(cat, 2), 0)
  assert.equal(use(cat, SPONGE, 0), false)
})

test('each full pass requires twice the original effort and keeps the selected tool', () => {
  const cat = startRound(spots)
  for (const tool of [SPONGE, SHOWER, DRYER, BRUSH]) {
    const original = tool === BRUSH ? 1 / 0.146 : spots.length
    for (let pass = 1; pass <= 2; pass++) {
      for (let i = 0; i < spots.length; i++) {
        assert.equal(use(cat, tool, i, original / spots.length), true)
        if (i !== spots.length - 1) assert.equal(cat.done, false)
      }
      assert.equal(cat.tool, tool)
      assert.ok(Math.abs(cat.tasks[tool].fraction - pass / 2) < 1e-10)
    }
  }
  assert.equal(cat.done, true)
})

test('interleaved spots in arbitrary order, with independent rounds', () => {
  const cat = startRound(spots)
  const other = startRound(spots)
  for (const batch of [[4, 3], [2], [5, 0, 1]]) {
    for (const tool of [SPONGE, SHOWER, DRYER, BRUSH]) {
      for (const i of batch.reverse()) {
        assert.equal(nextTool(cat, i), tool)
        use(cat, tool, i)
      }
    }
  }
  assert.equal(cat.done, true)
  assert.deepEqual(other, startRound(spots))
})

test('highlight both directions only on clean cats with unfinished neighbors', () => {
  const rounds = cats.map(() => startRound(spots))
  assert.deepEqual(catNavigation(rounds, 0), {
    clean: 0,
    finished: false,
    highlight: false,
    previous: rounds.length - 1,
    next: 1,
  })
  for (const id of [0, 1, 2, rounds.length - 1]) rounds[id].done = true
  assert.deepEqual(catNavigation(rounds, 0), {
    clean: 4,
    finished: false,
    highlight: true,
    previous: rounds.length - 2,
    next: 3,
  })
  assert.equal(catNavigation(rounds, 3).highlight, false)
})

test('the last unfinished cat can be anywhere, and the final one unlocks the celebration', () => {
  const rounds = cats.map(() => startRound(spots))
  for (const i of [...rounds.keys()].filter((i) => i !== 7).concat(7)) {
    for (const tool of [SPONGE, SHOWER, DRYER, BRUSH]) {
      for (let j = 0; j < spots.length; j++) use(rounds[i], tool, j)
    }
    const nav = catNavigation(rounds, i)
    assert.equal(nav.highlight, i !== 7)
    assert.equal(nav.finished, i === 7)
    if (nav.clean === rounds.length - 1) assert.deepEqual([nav.next, nav.previous], [7, 7])
  }
  assert.deepEqual(catNavigation(rounds, 7), {
    clean: rounds.length,
    finished: true,
    highlight: false,
    previous: 6,
    next: 8,
  })
})
