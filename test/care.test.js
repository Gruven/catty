import test from 'node:test'
import assert from 'node:assert/strict'
import { startRound, applyTool, nextTool, foam, water, SPONGE, SHOWER, DRYER, BRUSH } from '../src/care.js'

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
