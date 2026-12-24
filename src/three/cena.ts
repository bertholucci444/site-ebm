/* Cena 3D do topo: "E" cromado, anel neon, estrela e poeira. Three.js puro, sem React,
   importando só o que usa (o arquivo fica bem menor). */
import {
  ACESFilmicToneMapping, AdditiveBlending, BufferAttribute, BufferGeometry, CanvasTexture, Color, DoubleSide,
  EllipseCurve, ExtrudeGeometry, Fog, Group, LineBasicMaterial, LineLoop, Matrix4, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Points, PointsMaterial, Quaternion,
  RepeatWrapping, Scene, ShaderMaterial, Shape, ShapeGeometry, SphereGeometry, Sprite, SpriteMaterial, SRGBColorSpace, TorusGeometry, Vector2, WebGLRenderer,
  type BufferGeometry as Geo, type Material, type Object3D, type Texture,
} from 'three'
import { input, startInputListeners } from './input'
import { criarSatelites } from './satelites'

const ROXO = '#A63CFF'
const LILAS = '#C48BFF'
const FUNDO = '#08080A'
const Z0 = 8
const FOV = 35
const R = 2.7 // raio do anel
const rad = (g: number) => (g * Math.PI) / 180

export type Cena = { pausar: (v: boolean) => void; destruir: () => void }
type Opcoes = { leve: boolean; parada: boolean; vigiarFps: boolean; aoPronto: () => void; aoTravar: () => void }

function texturaBrilho(tam: number, meio: number): Texture {
  const c = document.createElement('canvas')
  c.width = c.height = tam
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(tam / 2, tam / 2, 0, tam / 2, tam / 2, tam / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.25, `rgba(255,255,255,${meio})`)
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, tam, tam)
  const t = new CanvasTexture(c)
  t.colorSpace = SRGBColorSpace
  return t
}

/** O mesmo "E" do SVG da logo, extrudado e com a inclinação de 12°. */
function geometriaE(): Geo {
  const pts = [[74, 688], [669, 688], [669, 523], [295, 523], [295, 428], [615, 428], [615, 270], [295, 270], [295, 165], [676, 165], [676, 0], [74, 0]]
  const geo = new ExtrudeGeometry(new Shape(pts.map(([x, y]) => new Vector2(x, y))), {
    depth: 150, bevelEnabled: true, bevelThickness: 24, bevelSize: 16, bevelSegments: 6, curveSegments: 1,
  })
  geo.center()
  geo.applyMatrix4(new Matrix4().set(1, Math.tan(rad(12)), 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1))
  const s = 2.4 / 688
  geo.scale(s, s, s)
  // a cor acompanha a altura: é o degradê da logo, somado ao reflexo do cromo
  const pos = geo.attributes.position
  const uv = geo.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.5, pos.getY(i) / 2.5 + 0.5)
  return geo
}

function texturaCromo(): Texture {
  const c = document.createElement('canvas')
  c.width = 4
  c.height = 512
  const ctx = c.getContext('2d')!
  const g = ctx.createLinearGradient(0, 0, 0, 512)
  ;[[0, '#ffffff'], [0.26, '#e9ebf0'], [0.42, '#8f929c'], [0.495, '#3a3b43'], [0.53, '#24252b'], [0.56, '#c9ccd4'], [0.7, '#ffffff'], [0.88, '#b4b7c0'], [1, '#f2f3f6']].forEach(([p, cor]) => g.addColorStop(p as number, cor as string))
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 4, 512)
  const t = new CanvasTexture(c)
  t.colorSpace = SRGBColorSpace
  return t
}

function geometriaEstrela(): Geo {
  const s = new Shape()
  s.moveTo(0, 50)
  s.bezierCurveTo(5, 12, 12, 5, 50, 0)
  s.bezierCurveTo(12, -5, 5, -12, 0, -50)
  s.bezierCurveTo(-5, -12, -12, -5, -50, 0)
  s.bezierCurveTo(-12, 5, -5, 12, 0, 50)
  const g = new ShapeGeometry(s, 12)
  g.scale(1 / 50, 1 / 50, 1)
  return g
}

/** Estúdio escuro com faixas de luz: é o que o cromo reflete. */
function salaDeLuz(cor: string): Scene {
  const sala = new Scene()
  sala.background = new Color('#030304')
  const P = Math.PI
  const faixas: [string, number, number[], number[], number[]][] = [
    ['#ffffff', 4, [0, 5, -1], [P / 2, 0, 0], [12, 1.4]],
    ['#ffffff', 2.2, [-5, 1, 0], [0, P / 2, 0], [9, 0.6]],
    ['#ffffff', 1.6, [5, -0.5, 0], [0, -P / 2, 0], [9, 0.45]],
    [cor, 3, [0, -5, 1], [-P / 2, 0, 0], [12, 3]],
    [cor, 3.5, [0, 0, -6], [0, 0, 0], [8, 5]],
    [LILAS, 2, [4, 3, 4], [0, -P / 4, 0], [3, 3]],
  ]
  // painel atrás da câmera com o degradê da logo (claro → faixa escura → claro): é ele que aparece na frente do E
  const c = document.createElement('canvas')
  c.width = 4
  c.height = 256
  const ctx = c.getContext('2d')!
  const g = ctx.createLinearGradient(0, 0, 0, 256)
  ;[[0, '#ffffff'], [0.3, '#dfe1e8'], [0.44, '#83868f'], [0.5, '#2c2d33'], [0.56, '#6d7079'], [0.72, '#c4c7cf'], [1, '#ffffff']].forEach(([p, cor]) => g.addColorStop(p as number, cor as string))
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 4, 256)
  const degrade = new CanvasTexture(c)
  degrade.colorSpace = SRGBColorSpace
  degrade.wrapT = RepeatWrapping
  degrade.repeat.y = 4
  degrade.offset.y = 0.5
  const painel = new Mesh(new PlaneGeometry(16, 16), new MeshBasicMaterial({ map: degrade, side: DoubleSide, toneMapped: false }))
  painel.position.set(0, 0.4, 7)
  sala.add(painel)
  for (const [luz, forca, p, r, t] of faixas) {
    const m = new Mesh(
      new PlaneGeometry(t[0], t[1]),
      new MeshBasicMaterial({ color: new Color(luz).multiplyScalar(forca), side: DoubleSide, toneMapped: false }),
    )
    m.position.set(p[0], p[1], p[2])
    m.rotation.set(r[0], r[1], r[2])
    sala.add(m)
  }
  return sala
}

function limpar(o: Object3D) {
  o.traverse((x) => {
    const m = x as Mesh
    m.geometry?.dispose()
    const mat = m.material as Material | Material[] | undefined
    ;(Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((k) => k.dispose())
  })
}

export function criarCena(palco: HTMLElement, op: Opcoes): Cena {
  const soltarEntrada = startInputListeners()
  const renderer = new WebGLRenderer({ antialias: true, powerPreference: 'high-performance', stencil: false })
  const dprMax = op.leve ? 1.5 : 1.75
  let dpr = Math.min(window.devicePixelRatio || 1, dprMax)
  renderer.setPixelRatio(dpr)
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%'
  palco.appendChild(renderer.domElement)

  const cena = new Scene()
  cena.background = new Color(FUNDO)
  cena.fog = new Fog(FUNDO, 14, 30)
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 80)
  camera.position.z = Z0

  const pmrem = new PMREMGenerator(renderer)
  const refletir = (cor: string) => {
    const sala = salaDeLuz(cor)
    const alvo = pmrem.fromScene(sala, 0.02)
    cena.environment = alvo.texture
    limpar(sala)
    return alvo
  }
  let ambiente = refletir(ROXO)

  const brilho = texturaBrilho(128, 0.35)
  const ponto = texturaBrilho(64, 0.6)
  const aditivo = { transparent: true, depthWrite: false, blending: AdditiveBlending } as const
  const sprite = (cor: string, opacity: number, escala: number) => {
    const s = new Sprite(new SpriteMaterial({ map: brilho, color: cor, opacity, ...aditivo }))
    s.scale.setScalar(escala)
    return s
  }

  // ---- E + anel
  const raiz = new Group()
  const inclina = new Group()
  raiz.add(inclina)
  cena.add(raiz)
  const cromo = texturaCromo()
  inclina.add(new Mesh(geometriaE(), new MeshStandardMaterial({ map: cromo, color: '#ffffff', metalness: 1, roughness: 0.14, envMapIntensity: 1.35 })))

  const giroAnel = new Group()
  giroAnel.rotation.z = rad(20)
  const anel = new Group()
  anel.rotation.x = -rad(70)
  giroAnel.add(anel)
  inclina.add(giroAnel)
  // brilho do neon: um tubo largo que some suavemente até a borda
  const halo = (espessura: number, forca: number, curva: number) =>
    anel.add(
      new Mesh(
        new TorusGeometry(R, espessura, 20, 160),
        new ShaderMaterial({
          uniforms: { cor: { value: new Color(ROXO) }, forca: { value: forca }, curva: { value: curva } },
          vertexShader: 'varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }',
          fragmentShader: 'uniform vec3 cor; uniform float forca; uniform float curva; varying vec3 n; varying vec3 v; void main(){ float f = pow(max(dot(normalize(n), normalize(v)), 0.), curva); gl_FragColor = vec4(cor, f * forca);\n#include <colorspace_fragment>\n}',
          ...aditivo,
        }),
      ),
    )
  halo(0.55, 0.22, 3.2)
  halo(0.2, 0.5, 1.8)
  // miolo por último e opaco: fica no roxo exato da marca, sem virar rosa
  const miolo = new Mesh(new TorusGeometry(R, 0.055, 14, 220), new MeshBasicMaterial({ color: ROXO, toneMapped: false, transparent: true }))
  miolo.renderOrder = 5
  anel.add(miolo)

  const cometa = new Group()
  cometa.rotation.z = rad(200)
  const bolinha = new SphereGeometry(1, 10, 10)
  for (let i = 0; i < 8; i++) {
    const m = new Mesh(bolinha, new MeshBasicMaterial({ color: '#e9d6ff', toneMapped: false, transparent: true, opacity: 1 - i / 9 }))
    m.position.set(R * Math.cos(-i * 0.03), R * Math.sin(-i * 0.03), 0)
    m.scale.setScalar(0.075 * (1 - i / 9))
    m.renderOrder = 6
    cometa.add(m)
  }
  const cabeca = sprite(ROXO, 0.6, 0.9)
  cabeca.position.x = R
  cometa.add(cabeca)
  anel.add(cometa)

  const estrela = new Group()
  estrela.position.set(R * Math.cos(rad(9)), R * Math.sin(rad(9)), 0)
  const corpoEstrela = new Mesh(geometriaEstrela(), new MeshBasicMaterial({ color: '#ffffff', toneMapped: false }))
  corpoEstrela.scale.setScalar(0.3)
  const brilhoEstrela = sprite('#d9b8ff', 0.7, 1.3)
  estrela.add(corpoEstrela, brilhoEstrela)
  anel.add(estrela)

  const satelites = criarSatelites(() => op.parada && desenhar(0, 0))
  inclina.add(satelites.grupo)

  const aura = sprite(ROXO, 0.28, 1)
  aura.position.z = -2.5
  aura.scale.set(11, 8, 1)
  raiz.add(aura)

  // ---- fundo
  const n = op.leve ? 350 : 900
  const pos = new Float32Array(n * 3)
  const cor = new Float32Array(n * 3)
  const paleta = [new Color('#ffffff'), new Color(ROXO), new Color(LILAS)]
  for (let i = 0; i < n; i++) {
    const r = 4 + Math.random() * 16
    const th = Math.random() * Math.PI * 2
    const ph = Math.acos(2 * Math.random() - 1)
    pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th) * 0.7, -Math.abs(r * Math.cos(ph)) + 2], i * 3)
    const c = paleta[Math.random() < 0.45 ? 0 : Math.random() < 0.5 ? 1 : 2]
    cor.set([c.r, c.g, c.b], i * 3)
  }
  const gPoeira = new BufferGeometry()
  gPoeira.setAttribute('position', new BufferAttribute(pos, 3))
  gPoeira.setAttribute('color', new BufferAttribute(cor, 3))
  const poeira = new Points(gPoeira, new PointsMaterial({ size: 0.09, map: ponto, vertexColors: true, opacity: 0.85, ...aditivo }))
  cena.add(poeira)

  const orbitas = new Group()
  orbitas.position.z = -1.5
  for (const [r, tilt, rot, opacity] of [[4.4, -72, 16, 0.32], [6.6, -66, 24, 0.2], [9.5, -74, 12, 0.14]]) {
    const g = new Group()
    g.rotation.z = rad(rot)
    const linha = new LineLoop(
      new BufferGeometry().setFromPoints(new EllipseCurve(0, 0, r, r, 0, Math.PI * 2).getPoints(150)),
      new LineBasicMaterial({ color: ROXO, transparent: true, opacity, depthWrite: false }),
    )
    linha.rotation.x = rad(tilt)
    g.add(linha)
    orbitas.add(g)
  }
  cena.add(orbitas)

  // ---- cor do site (o provador da página troca)
  const pintar = () => {
    const cor = getComputedStyle(document.documentElement).getPropertyValue('--color-roxo').trim() || ROXO
    ambiente.dispose()
    ambiente = refletir(cor)
    cena.traverse((o) => {
      const mat = (o as Mesh).material as (MeshBasicMaterial & { uniforms?: { cor?: { value: Color } } }) | undefined
      if (!mat) return
      const alvo = mat.uniforms?.cor?.value ?? mat.color
      if (!alvo) return
      o.userData.roxo ??= alvo.getHexString() === new Color(ROXO).getHexString()
      if (o.userData.roxo) alvo.set(cor)
    })
    if (op.parada) desenhar(0, 0)
  }
  window.addEventListener('ebm:cor', pintar)

  // ---- tamanho
  const ajustar = () => {
    const w = palco.clientWidth || 1
    const h = palco.clientHeight || 1
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    if (op.parada) desenhar(0, 0)
  }

  const suave = { x: 0, y: 0, s: 0 }
  const q = new Quaternion()
  function desenhar(t: number, dt: number) {
    const vh = 2 * Z0 * Math.tan(rad(FOV / 2))
    const vw = vh * camera.aspect
    const { wide, freeTop, freeBottom } = input
    const x = wide ? vw * 0.222 : 0
    const y = wide ? 0.05 : (0.5 - (freeTop + freeBottom) / 2) * vh
    raiz.position.set(x, y, 0)
    raiz.scale.setScalar(wide ? Math.min(1.1, (vw * 0.5) / 7.4, vh / 5) : Math.min(1, (vw * 1.02) / 6.9, ((freeBottom - freeTop) * vh) / 4.7))

    const k = op.parada ? 1 : 1 - Math.pow(0.001, dt) // suavização que não depende do FPS
    suave.x += (input.x - suave.x) * k * 0.6
    suave.y += (input.y - suave.y) * k * 0.6
    suave.s += (input.scroll - suave.s) * k

    raiz.rotation.y = suave.s * Math.PI * 2 // rolar a página faz o E girar
    inclina.rotation.y = -0.18 + suave.x * 0.38 + Math.sin(t * 0.45) * 0.1
    inclina.rotation.x = 0.06 + suave.y * 0.22 + Math.sin(t * 0.6) * 0.04
    inclina.position.y = Math.sin(t * 0.9) * 0.06
    camera.position.set(suave.x * 0.25, -suave.y * 0.15, Z0 + suave.s * 2)
    camera.lookAt(0, 0, 0)

    cometa.rotation.z -= dt * 0.55
    poeira.rotation.y += dt * 0.012
    poeira.rotation.x += dt * 0.004
    const p = 0.5 + 0.5 * Math.sin(t * 2.1)
    corpoEstrela.scale.setScalar(0.3 * (0.92 + p * 0.16))
    corpoEstrela.rotation.z = Math.sin(t * 0.7) * 0.08
    brilhoEstrela.material.opacity = 0.55 + p * 0.35
    // a estrela fica sempre de frente para a câmera
    anel.getWorldQuaternion(q).invert()
    estrela.quaternion.copy(q.multiply(camera.quaternion))
    satelites.mover(t, dt, camera, wide, op.parada)
    renderer.render(cena, camera)
  }

  // ---- laço
  let quadro = 0
  let antes = 0
  let tempo = 0
  let pausada = false
  let avisou = false
  const fps = { n: 0, t: 0 }
  const laco = (agora: number) => {
    quadro = requestAnimationFrame(laco)
    const bruto = antes ? (agora - antes) / 1000 : 0.016
    antes = agora
    const dt = Math.min(bruto, 0.05)
    tempo += dt
    desenhar(tempo, dt)
    if (!avisou) {
      avisou = true
      op.aoPronto()
    }
    // aparelho travando: primeiro baixa a resolução; se continuar, volta pra imagem parada
    if (!op.vigiarFps || fps.n < 0) return
    if (++fps.n > 20) fps.t += bruto
    if (fps.n >= 100) {
      const lento = fps.t / 80 > 1 / 28
      fps.n = lento ? 0 : -1
      fps.t = 0
      if (!lento) return
      if (dpr > 1) {
        dpr = 1
        renderer.setPixelRatio(1)
        ajustar()
      } else op.aoTravar()
    }
  }

  if (document.documentElement.style.getPropertyValue('--color-roxo')) pintar()
  ajustar()
  const ro = new ResizeObserver(ajustar)
  ro.observe(palco)
  if (op.parada) {
    desenhar(0, 0)
    op.aoPronto()
  } else quadro = requestAnimationFrame(laco)

  return {
    pausar(v) {
      if (op.parada || v === pausada) return
      pausada = v
      cancelAnimationFrame(quadro)
      antes = 0
      if (!v) quadro = requestAnimationFrame(laco)
    },
    destruir() {
      cancelAnimationFrame(quadro)
      ro.disconnect()
      soltarEntrada()
      window.removeEventListener('ebm:cor', pintar)
      limpar(cena)
      satelites.destruir()
      ambiente.dispose()
      pmrem.dispose()
      brilho.dispose()
      cromo.dispose()
      ponto.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    },
  }
}
