import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { cats, makeCat } from '../src/garden/cat.js'
import { mudField } from '../src/garden/mud.js'

test('washing stays local, cannot go backwards, and resets exactly', () => {
  const field = mudField([-0.53, 1, 0, 0.53, 1, 0], 2)
  const original = field.values.slice()
  assert.equal(field.percent, 0)
  field.wash([0, 5, 0], 0.4, 1)
  assert.deepEqual(field.values, original)
  field.wash([0.53, 1, 0], 0.4, 1)
  const progress = field.percent
  assert.ok(progress > 0 && progress < 100)
  field.wash([0.53, 1, 0], 0.4, 1)
  assert.equal(field.percent, progress)
  field.wash([-0.53, 1, 0], 0.4, 1)
  assert.equal(field.percent, 100)
  assert.ok(field.values.every((v) => v === 0))
  field.reset()
  assert.equal(field.percent, 0)
  assert.deepEqual(field.values, original)
})

test('all cats can be washed from several sides with the normal camera and wide spray', () => {
  const camera = new T.PerspectiveCamera(39, 1.3, 0.05, 60)
  const ray = new T.Raycaster()
  camera.position.set(0, 1.52 + 8.5 * Math.sin(0.219), 8.5 * Math.cos(0.219))
  camera.lookAt(0, 1.52, 0)
  camera.updateMatrixWorld()
  for (const i of cats.keys()) {
    const cat = makeCat(i)
    for (let n = 0; n < 6 && cat.field.percent < 100; n++) {
      cat.root.rotation.y = -0.91 + (n * Math.PI) / 3
      cat.root.updateMatrixWorld()
      for (let x = -0.6; x <= 0.6; x += 0.105)
        for (let y = -0.75; y <= 0.75; y += 0.133) {
          ray.setFromCamera({ x, y }, camera)
          const hit = ray.intersectObject(cat.surface, false)[0]
          if (hit) cat.field.wash(cat.root.worldToLocal(hit.point).toArray(), 0.69, 0.29)
        }
      if (n === 0) assert.ok(cat.field.percent > 0 && cat.field.percent < 100)
    }
    assert.equal(cat.field.percent, 100, cats[i].name)
  }
})
