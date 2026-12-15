import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { cats, makeCat } from '../src/garden/cat.js'
import { mudField, FOAM, JET, SHOWER, DRYER, tools } from '../src/garden/mud.js'

const a = [-0.53, 1, 0],
  b = [0.53, 1, 0]
const full = () => 0.999

test('soap and water are local, rinsing alone does not win, and a fresh bath starts dry', () => {
  const field = mudField([...a, ...b], 2, full)
  const original = field.values.slice()
  field.apply([0, 5, 0], JET, 4)
  assert.deepEqual(field.values, original)
  field.apply(a, FOAM, 1)
  assert.equal(field.foam, 50)
  assert.equal(field.percent, 0)
  field.apply(a, DRYER, 1)
  assert.equal(field.foam, 50)
  field.apply(a, SHOWER, 1)
  assert.equal(field.foam, 0)
  assert.equal(field.wet, 50)
  assert.ok(field.percent > 49 && field.percent < 55)
  field.apply(b, SHOWER, 5)
  assert.equal(field.percent, 100)
  assert.equal(field.wet, 100)
  assert.equal(field.done, false)
  field.apply(a, DRYER, 1)
  assert.equal(field.wet, 50)
  field.apply(b, DRYER, 1)
  assert.equal(field.wet, 0)
  assert.equal(field.done, true)
  field.reset()
  assert.equal(field.done, false)
  assert.deepEqual(field.values, original)
})

test('both water nozzles wash bare dirt at one tenth of the soaped rate, including sub-byte steps', () => {
  for (const mode of [JET, SHOWER]) {
    const field = mudField([...a, ...b], 3, full)
    field.apply(a, FOAM, 0.2)
    for (let i = 0; i < 100; i++) {
      field.apply(a, mode, 0.008 / tools[mode].rate)
      field.apply(b, mode, 0.008 / tools[mode].rate)
    }
    assert.equal(field.percent, 46)
    field.apply(a, mode, 0.21 / tools[mode].rate)
    field.apply(b, mode, 9.21 / tools[mode].rate)
    assert.equal(field.percent, 100)
  }
})

test('different random loads retain the original patches and can coat the whole cat', () => {
  let roll = 0
  const field = mudField([...a, ...b], 2, () => roll)
  const baseline = field.values.slice()
  roll = 0.45
  field.reset()
  const medium = field.values.slice()
  assert.notDeepEqual(medium, baseline)
  roll = full()
  field.reset()
  for (let i = 0; i < baseline.length; i += 4) {
    assert.ok(medium[i] >= baseline[i])
    assert.equal(field.values[i], 255)
  }
})

test('each breed reacts to face contact and can be foamed, rinsed and dried from several sides', () => {
  const camera = new T.PerspectiveCamera(39, 1.3, 0.05, 60)
  const ray = new T.Raycaster()
  camera.position.set(0, 1.52 + 8.5 * Math.sin(0.219), 8.5 * Math.cos(0.219))
  camera.lookAt(0, 1.52, 0)
  camera.updateMatrixWorld()
  for (const i of cats.keys()) {
    const cat = makeCat(i, full)
    assert.equal(cat.react.contact(new T.Vector3(0.35, 2.1, 1.62), 2, SHOWER), true)
    cat.react.frame(2, 0.05, 500)
    const hidden = cat.eyes.filter((c) => !c.visible)
    assert.equal(hidden.length, 2)
    cat.react.frame(3, 0.2, 500)
    assert.ok(hidden.every((c) => c.visible))
    const angles = []
    for (let n = 0; n < 6; n++) {
      cat.root.rotation.y = -0.91 + (n * Math.PI) / 3
      cat.root.updateMatrixWorld()
      const points = []
      for (let x = -0.6; x <= 0.6; x += 0.105)
        for (let y = -0.75; y <= 0.75; y += 0.133) {
          ray.setFromCamera({ x, y }, camera)
          const hit = ray.intersectObject(cat.surface, false)[0]
          if (hit) points.push(cat.root.worldToLocal(hit.point).toArray())
        }
      angles.push(points)
    }
    for (const mode of [FOAM, SHOWER, DRYER]) {
      for (const [j, points] of angles.entries()) {
        for (const p of points) cat.field.apply(p, mode, 0.52)
        if (j === 0 && mode === SHOWER) assert.ok(cat.field.percent > 0 && cat.field.percent < 100)
      }
      const field = cat.field
      if (mode === FOAM) assert.ok(field.foam > 75 && field.percent === 0)
      if (mode === SHOWER)
        assert.ok(
          field.percent === 100 && field.wet > 70 && !field.done,
          JSON.stringify([cats[i].name, field.percent, field.foam, field.wet]),
        )
    }
    assert.ok(
      cat.field.done,
      JSON.stringify([cats[i].name, cat.field.percent, cat.field.foam, cat.field.wet]),
    )
  }
})
