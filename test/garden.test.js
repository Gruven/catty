import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { disposeModel } from '../src/model.js'
import { behavior } from '../src/garden/behavior.js'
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

test('increasing the random load retains existing patches', () => {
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
    assert.ok(field.values[i] >= medium[i])
  }
})

test('gestures vary without rapid repeats and match the tool, temperament and contact area', () => {
  assert.equal(new Set(cats.map((cat) => cat.voice)).size, cats.length)
  for (const cat of cats) {
    const react = behavior(cat.likes, () => 0)
    const first = react('body', SHOWER, 0)
    assert.equal(first.sound, cat.likes ? 'purr' : 'long')
    assert.equal(react('body', SHOWER, 0.1), undefined)
    assert.notEqual(react('body', SHOWER, 2).gesture, first.gesture)
    assert.equal(react('face', SHOWER, 2.1).face, true)
    assert.equal(react('paw', JET, 3).gesture, 'peek')
    assert.equal(react('tail', JET, 4).gesture, 'lookBack')
    assert.equal(react('body', DRYER, 5).sound, 'purr')
  }
})

test('the roster has distinct cats and breed models', () => {
  assert.ok(cats.length >= 12)
  for (const key of ['name', 'breed', 'build']) {
    assert.equal(new Set(cats.map((cat) => cat[key])).size, cats.length)
  }
})

test('rebuilding a released model restores the coat without rerolling its mud', () => {
  const index = cats.findIndex((cat) => cat.build === 'munchkin')
  const original = makeCat(index, full)
  const { field } = original
  field.apply([0.3, 1.77, 1.6], FOAM, 0.4)
  field.apply([0.35, 1, -0.5], SHOWER, 0.4)
  assert.ok(field.foam > 0 && field.wet > 0)
  const saved = field.values.slice()
  disposeModel(original.root)
  original.dirt.dispose()
  const restored = makeCat(index, () => assert.fail('Unexpected random roll'), field)
  assert.equal(restored.field, field)
  assert.deepEqual(restored.dirt.image.data, saved)
  restored.field.reset()
  assert.equal(restored.field.foam, 0)
  assert.equal(restored.field.wet, 0)
})

function checkCheeks(cat, name) {
  const fur = cat.root.children.find(
    (o) => o.isMesh && o !== cat.surface && o.material === cat.surface.material,
  )
  const { position, normal, strand, headPart } = fur.geometry.attributes
  const toHead = cat.eyes[0].parent.matrix.clone().invert()
  const root = new T.Vector3(),
    hair = new T.Vector3(),
    outward = new T.Vector3()
  const count = [0, 0],
    total = [0, 0]
  // Every third vertex is a tip. Recover its root and compare matching patches
  // on the two cheeks, allowing for the random lengths of individual hairs.
  for (let i = 2; i < position.count; i += 3) {
    if (!headPart.getX(i)) continue
    hair.fromBufferAttribute(strand, i)
    root.fromBufferAttribute(position, i).sub(hair).applyMatrix4(toHead)
    if (Math.abs(root.x) < 0.45 || Math.abs(root.y) > 0.25 || root.z < 0) continue
    const side = root.x > 0 ? 1 : 0
    count[side]++
    total[side] += hair.length()
    assert.ok(outward.fromBufferAttribute(normal, i).dot(hair) > 0.005, name + ' buried tip')
  }
  const [left, right] = total.map((length, i) => length / count[i])
  assert.ok(Math.abs(left - right) < Math.max(left, right) * 0.08, name + ' uneven cheeks')
}

test('each breed has even cheek fur, reacts to face contact and can be washed and dried', () => {
  const camera = new T.PerspectiveCamera(39, 1.3, 0.05, 60)
  const ray = new T.Raycaster()
  camera.position.set(0, 1.52 + 8.5 * Math.sin(0.219), 8.5 * Math.cos(0.219))
  camera.lookAt(0, 1.52, 0)
  camera.updateMatrixWorld()
  for (const i of cats.keys()) {
    let roll = 0
    const cat = makeCat(i, () => roll)
    checkCheeks(cat, cats[i].name)
    const baseline = cat.field.initialCoverage
    roll = 0.5
    cat.field.reset()
    const mid = cat.field.initialCoverage
    roll = full()
    cat.field.reset()
    const max = cat.field.initialCoverage
    assert.ok(baseline < mid && mid < max)
    assert.ok(max > 0.94 && max <= 0.95, cats[i].name + ' ' + max)
    assert.equal(cat.field.percent, 0)
    assert.equal(cat.react.contact(new T.Vector3(0.35, 2.1, 1.62), 2, SHOWER).face, true)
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
