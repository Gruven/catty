import * as T from 'three'
import { FOAM, SHOWER, DRYER } from './mud.js'
import { group, cyl, ring, vec, paint, chrome, mesh, rng, oval } from '../model'

export function hose(scene, camera) {
  const handle = group(scene)
  const nozzle = group(handle)
  const foamHead = group(handle)
  const lavender = paint('#bc84ff', 0.51)
  cyl(foamHead, lavender, 0, -0.224, 0, 0.142, 0.34, 0.162)
  cyl(foamHead, chrome, 0, -0.38, 0, 0.145, 0.05)
  ring(foamHead, '#ffecfe', 0, -0.064, 0, 0.156, 0.02)
  cyl(foamHead, '#fefaff', 0, -0.142, 0, 0.159, 0.059)
  for (let i = 0; i < 8; i++) {
    const angle = (Math.PI * i) / 4
    oval(foamHead, '#f4fcff', Math.cos(angle) * 0.1, -0.03, Math.sin(angle) * 0.1, 0.059)
  }
  const dryer = group(handle)
  const coral = paint('#ff855c', 0.46)
  cyl(dryer, coral, 0, -0.306, 0, 0.228, 0.4, 0.139)
  oval(dryer, coral, 0, -0.46, 0, 0.23, 0.17, 0.23)
  cyl(dryer, '#fff8e9', 0, -0.09, 0, 0.156, 0.154, 0.12)
  ring(dryer, chrome, 0, -0.026, 0, 0.122, 0.016)
  cyl(dryer, '#583948', 0, -0.565, 0, 0.194, 0.058)
  for (let i = 0; i < 5; i++) {
    ring(dryer, '#ffe0ca', 0, -0.58 - i * 0.012, 0, 0.165 - i * 0.029, 0.009)
  }
  const teal = paint('#03b3b0', 0.41),
    rubber = paint('#233e56', 0.18),
    brass = paint('#ffae37', 0.52)

  cyl(nozzle, rubber, 0, -0.43, 0, 0.1, 0.33, 0.091)
  for (let j = 0; j < 7; j++) ring(nozzle, '#35566a', 0, -0.55 + j * 0.043, 0, 0.097, 0.007)
  cyl(nozzle, brass, 0, -0.266, 0, 0.108, 0.104)
  cyl(nozzle, teal, 0, -0.149, 0, 0.117, 0.211, 0.144)
  cyl(nozzle, chrome, 0, -0.052, 0, 0.151, 0.081)
  ring(nozzle, rubber, 0, -0.018, 0, 0.137, 0.018)
  cyl(nozzle, brass, 0, 0, 0, 0.113, 0.044)
  for (let i = 0; i < 20; i++) {
    const a = (i * Math.PI) / 10
    cyl(nozzle, '#ffe19b', 0.109 * Math.cos(a), -0.25, 0.109 * Math.sin(a), 0.007, 0.056)
  }
  const path = new T.CatmullRomCurve3([vec(), vec(), vec(), vec()])
  const pipe = mesh(scene, new T.BufferGeometry(), teal)
  let previous = ''
  const random = rng(17)
  const geo = new T.BufferGeometry(),
    lines = 54,
    steps = 14
  const pts = new T.BufferAttribute(new Float32Array(lines * steps * 6), 3)
  geo.setAttribute('position', pts)
  const water = new T.LineSegments(
    geo,
    new T.LineBasicMaterial({ color: '#c6f7ff', transparent: true, opacity: 0.49, depthWrite: false }),
  )
  water.frustumCulled = false
  scene.add(water)
  const drops = new T.InstancedMesh(
    new T.SphereGeometry(1, 7, 5),
    new T.MeshBasicMaterial({ color: '#a7efff', transparent: true, opacity: 0.75, depthWrite: false }),
    240,
  )
  drops.frustumCulled = false
  scene.add(drops)
  const seeds = Array.from({ length: 240 }, () => [random(), random(), random(), random()])
  const s = vec(),
    up = vec(0, 1, 0),
    dir = vec(),
    side = vec(),
    vertical = vec(),
    q = vec()
  const dummy = new T.Object3D()
  let edge = 1,
    goal = 1,
    previousTime = 0
  function render(time, target, mode, active, visible, x) {
    const foaming = mode === FOAM,
      drying = mode === DRYER
    const wide = mode === SHOWER || foaming || drying
    nozzle.visible = !drying
    foamHead.visible = foaming
    dryer.visible = drying
    water.material.color.set(drying ? '#fff0bb' : foaming ? '#fff5ff' : '#c6f7ff')
    water.material.opacity = drying ? 0.27 : foaming ? 0.33 : 0.49
    drops.material.color.set(foaming ? '#fffaff' : '#a7efff')
    drops.material.opacity = foaming ? 0.94 : 0.75
    // Swing below the cat when changing hands so the nozzle never hides the target.
    if (!active || x < -0.18) goal = 1
    else if (x > 0.35) goal = -1
    edge += (goal - edge) * (1 - Math.exp(-14 * (time - previousTime)))
    if (Math.abs(edge - goal) < 0.002) edge = goal
    previousTime = time
    handle.visible = pipe.visible = visible
    pipe.material = drying ? rubber : teal
    water.visible = active
    drops.visible = active && !drying
    if (!visible) return
    const aspect = camera.aspect
    const half = Math.tan((camera.fov * Math.PI) / 360)
    const dist = 2.9
    s.set(
      half * dist * aspect * edge * (aspect < 0.85 ? 0.54 : 0.56),
      -half * dist * ((aspect < 0.85 ? 0.46 : 0.47) + 0.4 * (1 - Math.abs(edge))),
      -dist,
    )
      .applyQuaternion(camera.quaternion)
      .add(camera.position)
    dir.subVectors(target, s).normalize()
    const k = half * dist * (aspect < 0.85 ? 0.37 : 0.56)
    handle.position.copy(s)
    handle.scale.setScalar(k)
    handle.quaternion.setFromUnitVectors(up, dir)
    const key = [...s, ...dir, k, mode].join()
    if (key !== previous) {
      previous = key
      path.points[0].copy(s).addScaledVector(dir, -0.48 * k)
      path.points[1].copy(s).addScaledVector(dir, -0.71 * k)
      path.points[2]
        .set(0.86 * half * dist * aspect * edge, -0.81 * half * dist, -dist * 0.76)
        .applyQuaternion(camera.quaternion)
        .add(camera.position)
      path.points[3]
        .set(1.13 * half * dist * aspect * edge, -1.34 * half * dist, -dist * 0.68)
        .applyQuaternion(camera.quaternion)
        .add(camera.position)
      pipe.geometry.dispose()
      pipe.geometry = new T.TubeGeometry(path, 24, (drying ? 0.031 : 0.078) * k, 12)
    }
    if (!active) return
    const width = drying ? 0.6 : wide ? 0.41 : 0.137
    side.crossVectors(dir, up).normalize()
    vertical.crossVectors(side, dir)
    function point(t, j) {
      const [a, b, c] = seeds[j],
        alpha = a * 6.28 + sinWave(t, c) * (drying ? 0.31 : 0.062)
      const spread = (k * (wide ? 0.08 : 0.04) * (1 - t) + width * t) * Math.sqrt(b)
      q.lerpVectors(s, target, t)
        .addScaledVector(side, Math.cos(alpha) * spread)
        .addScaledVector(vertical, Math.sin(alpha) * spread)
      q.y += (drying ? 0 : 0.31) * t * (1 - t)
      return q
    }
    function sinWave(t, c) {
      return Math.sin(37 * t + c * 7 - time * 23)
    }
    const strands = drying ? 17 : lines
    geo.setDrawRange(0, strands * steps * 2)
    for (let j = 0; j < strands; j++) {
      for (let i = 0; i < steps; i++) {
        const n = (j * steps + i) * 2
        const t = (i + ((time * 7 + seeds[j][3]) % 1)) / steps
        point(t, j)
        pts.setXYZ(n, q.x, q.y, q.z)
        point(Math.min(1, t + (j % 3 === 0 ? 0.97 : 0.62) / steps), j)
        pts.setXYZ(n + 1, q.x, q.y, q.z)
      }
    }
    pts.needsUpdate = true
    if (drying) return
    for (let i = 0; i < seeds.length; i++) {
      const [a, b, c, d] = seeds[i]
      const t = (time * (i < 148 ? 3.4 : 2.6) + a) % 1
      if (i < 148) point(t, i)
      else {
        q.copy(target)
        q.x += Math.cos(b * 6.28) * (0.18 + 0.49 * d) * t
        q.z += Math.sin(b * 6.28) * (0.18 + 0.49 * d) * t
        q.y += t * (0.68 + 1.12 * c) - 1.77 * t * t
      }
      const r = (foaming ? 0.026 + 0.057 * c : 0.006 + 0.019 * c) * (i < 148 ? 0.38 + 0.82 * t : 1 - t * 0.6)
      dummy.position.copy(q)
      dummy.scale.set(r, foaming ? r : r * 1.35, r)
      dummy.updateMatrix()
      drops.setMatrixAt(i, dummy.matrix)
    }
    drops.instanceMatrix.needsUpdate = true
  }
  return render
}
