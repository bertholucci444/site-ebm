/* Frasco em 3D de verdade pras artes de foto de produto (usado pelo cards.cjs). */
import * as T from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

window.produto = async ({ w, h, cor = '#ff4f93', palco = false, chapado = false, giro = -0.12 }) => {
  await document.fonts.load('italic 40px D')
  const r = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true })
  r.setSize(w, h); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = chapado ? 0.55 : 1.05; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap
  const s = new T.Scene(); s.environment = new T.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.03).texture; s.environmentIntensity = chapado ? 0.9 : 0.55
  const c = new T.PerspectiveCamera(26, w / h, 0.1, 50); c.position.set(0, palco ? 1.5 : 1.25, palco ? 9.2 : 7.6); c.lookAt(0, palco ? 0.72 : 1.18, 0)
  const cv = document.createElement('canvas'); cv.width = 2048; cv.height = 1024; const x = cv.getContext('2d')
  x.fillStyle = cor; x.fillRect(0, 0, 2048, 1024); x.fillStyle = '#fff'; x.textAlign = 'center'
  x.font = 'italic 250px D'; x.fillText('LIS', 1024, 520); x.font = '700 50px M'; x.fillText('SHAMPOO', 1024, 610); x.font = '600 38px M'; x.fillText('cabelo com cor', 1024, 668)
  const tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8
  const g = new T.Group(), pts = [[0, 0], [0.62, 0], [0.7, 0.04], [0.72, 0.12], [0.72, 1.62], [0.68, 1.78], [0.5, 1.92], [0.3, 1.98], [0.28, 2.02]].map((p) => new T.Vector2(...p))
  const corpo = new T.Mesh(new T.LatheGeometry(new T.SplineCurve(pts).getPoints(90), 96), new T.MeshPhysicalMaterial({ color: cor, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12 }))
  const rot = new T.Mesh(new T.CylinderGeometry(0.728, 0.728, 1.3, 96, 1, true, 0, Math.PI * 2), new T.MeshPhysicalMaterial({ map: tx, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.12 })); rot.position.y = 0.86; rot.rotation.y = Math.PI
  const m = new T.MeshStandardMaterial({ color: '#17171b', roughness: 0.3, metalness: 0.5 })
  const cil = (a, b, h, y) => { const o = new T.Mesh(new T.CylinderGeometry(a, b, h, 64), m); o.position.y = y; return o }
  const bico = new T.Mesh(new T.CapsuleGeometry(0.085, 0.42, 8, 24), m); bico.rotation.z = Math.PI / 2 - 0.12; bico.position.set(0.24, 2.52, 0)
  g.add(corpo, rot, cil(0.33, 0.33, 0.22, 2.1), cil(0.08, 0.08, 0.3, 2.34), cil(0.2, 0.22, 0.12, 2.5), bico); g.rotation.y = giro
  s.add(g)
  if (palco) {
    const p = (ra, al, y, px, pz) => { const o = new T.Mesh(new T.CylinderGeometry(ra, ra, al, 96), new T.MeshStandardMaterial({ color: '#3a1326', roughness: 0.55 })); o.position.set(px, y, pz); s.add(o) }
    p(1.7, 0.3, -0.15, 0, 0); p(2.6, 0.3, -0.45, 0, 0); p(0.62, 1.1, 0.25, -2, -0.7); p(0.5, 0.6, 0, 1.95, -0.3)
    const b = new T.Mesh(new T.SphereGeometry(0.34, 48, 48), new T.MeshPhysicalMaterial({ color: cor, roughness: 0.2, clearcoat: 1 })); b.position.set(-2, 1.14, -0.7); s.add(b)
  }
  const L = new T.SpotLight('#fff', chapado ? 10 : 120, 0, 0.5, 0.7); L.position.set(-3, 6, 5); L.castShadow = true; L.shadow.mapSize.set(2048, 2048); L.shadow.radius = 6; L.shadow.bias = -0.0005; s.add(L)
  if (!chapado) { const k = new T.PointLight(cor, 40); k.position.set(3, 2, -2); s.add(k) }
  s.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true })
  r.render(s, c); const u = r.domElement.toDataURL('image/png'); r.dispose(); r.forceContextLoss(); return u
}
