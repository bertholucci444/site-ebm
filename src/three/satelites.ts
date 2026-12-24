/* Placas com os serviços da EBM girando em volta do "E": posts, logo, currículo, site, slides e TCC.
   A órbita é mais aberta que o anel: na frente elas passam por baixo do E e no fundo por cima, sem tapar a marca. */
import {
  Color, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, Quaternion, Euler, Shape, ShapeGeometry, SRGBColorSpace, TextureLoader,
  type BufferAttribute, type Camera, type Texture,
} from 'three'

/** grade de public/img/orbita.webp (scripts/artigo/orbita.cjs): 3 colunas × 2 linhas de 340×320.
    A ordem da volta alterna loja e estudo. */
const PECAS = [0, 4, 2, 3, 5, 1].map((n) => ({ x: (n % 3) * 340, y: Math.floor(n / 3) * 320, w: 340, h: 320, alt: 0.98, canto: 0.12 }))
const LADO = 1024

function placa(w: number, h: number, r: number): Shape {
  const s = new Shape(), a = w / 2, b = h / 2
  s.moveTo(-a + r, -b)
  s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r)
  s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b)
  s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r)
  s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b)
  return s
}

export function criarSatelites(aoCarregar: () => void) {
  const grupo = new Group()
  grupo.visible = false
  const plano = new Group()
  grupo.add(plano)
  let mapa: Texture | null = null
  let entrada = 0

  const itens = PECAS.map((p, i) => {
    const w = (p.alt * p.w) / p.h
    const lateral = new MeshStandardMaterial({ color: '#8d9099', metalness: 1, roughness: 0.3, transparent: true })
    const forma = placa(w, p.alt, p.canto)
    const corpo = new Mesh(new ExtrudeGeometry(forma, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.014, bevelSegments: 2, curveSegments: 6 }), lateral)
    corpo.position.z = -0.064
    const g = new ShapeGeometry(forma, 6)
    const uv = g.attributes.uv as BufferAttribute
    for (let k = 0; k < uv.count; k++) uv.setXY(k, (p.x + (uv.getX(k) / w + 0.5) * p.w) / LADO, 1 - (p.y + (0.5 - uv.getY(k) / p.alt) * p.h) / LADO)
    const arte = new MeshBasicMaterial({ toneMapped: false, transparent: true })
    const frente = new Mesh(g, arte)
    frente.position.z = 0.002
    const peca = new Group()
    corpo.renderOrder = 7
    frente.renderOrder = 8
    peca.add(corpo, frente)
    plano.add(peca)
    return { peca, arte, lateral, fase: (i / PECAS.length) * Math.PI * 2 }
  })

  new TextureLoader().load('/img/orbita.webp?v=3', (t) => {
    t.colorSpace = SRGBColorSpace
    t.anisotropy = 4
    mapa = t
    itens.forEach(({ arte }) => { arte.map = t; arte.needsUpdate = true })
    grupo.visible = true
    aoCarregar()
  })

  const q = new Quaternion(), bal = new Quaternion(), e = new Euler(), branco = new Color('#fff')
  return {
    grupo,
    mover(t: number, dt: number, camera: Camera, largo: boolean, parada: boolean) {
      if (!grupo.visible) return
      entrada = parada ? 1 : Math.min(1, entrada + dt / 1.6)
      const sobe = 1 - Math.pow(1 - entrada, 3)
          const raioX = 2.85, raioZ = 2, raioY = largo ? 1.7 : 1.62, tam = 1.3
      grupo.parent!.getWorldQuaternion(q).invert().multiply(camera.quaternion)
      itens.forEach(({ peca, arte, lateral, fase }, i) => {
        const a = fase + t * 0.16 + (1 - sobe) * 1.4
        const c = Math.cos(a), s = Math.sin(a) // s = 1: na frente
        peca.position.set(raioX * c * (0.6 + 0.4 * sobe), -raioY * s + 0.36 * c, raioZ * s)
        e.set(Math.sin(t * 0.7 + i) * 0.1, -c * 0.5 + Math.sin(t * 0.5 + i * 2) * 0.12, Math.sin(t * 0.6 + i * 1.7) * 0.09 - c * 0.08)
        peca.quaternion.copy(q).multiply(bal.setFromEuler(e))
        peca.scale.setScalar(tam * sobe * (0.86 + 0.06 * s))
        // do meio pra frente a placa fica por cima do anel: nada risca o nome do serviço
        lateral.depthTest = arte.depthTest = s < -0.4
        // o fundo escurece: dá profundidade e deixa o E na frente
        arte.color.copy(branco).multiplyScalar(0.45 + 0.55 * Math.min(1, Math.max(0, (s + 0.75) / 1.1)))
      })
    },
    destruir: () => mapa?.dispose(),
  }
}
