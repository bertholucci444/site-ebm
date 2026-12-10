import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense, lazy, useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { input, startInputListeners } from './input'
import { makeGlowTexture } from './textures'
import { StudioEnv } from './StudioEnv'
import { force3D } from '../lib/device'

const Effects = lazy(() => import('./Effects'))

const PURPLE = '#A63CFF'
const Z0 = 8 // distância base da câmera
const FOV = 35
const R = 2.7 // raio do anel
const deg = THREE.MathUtils.degToRad

export type SceneProps = {
  /** high: desktop com bloom; low: celular, sem pós-processamento e com menos partículas */
  quality: 'high' | 'low'
  /** cena fora da tela: para de renderizar */
  paused: boolean
  /** prefers-reduced-motion: desenha uma vez e fica parada */
  still: boolean
  onReady: () => void
  /** chamado se o aparelho não aguentar (FPS baixo) */
  onSlow: () => void
}

/* ---------------- O "E" cromado (extrudado do path do ebm-simbolo.svg) ---------------- */

function useEGeometry() {
  return useMemo(() => {
    // Mesmo desenho do path "M74 688H669V523H295V428H615V270H295V165H676V0H74Z" do SVG da logo
    const pts: [number, number][] = [
      [74, 688], [669, 688], [669, 523], [295, 523], [295, 428], [615, 428],
      [615, 270], [295, 270], [295, 165], [676, 165], [676, 0], [74, 0],
    ]
    const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)))
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 150,
      bevelEnabled: true,
      bevelThickness: 24,
      bevelSize: 16,
      bevelSegments: 6,
      curveSegments: 1,
    })
    geo.center()
    // itálico: a mesma inclinação de 12° da logo
    const k = Math.tan(deg(12))
    geo.applyMatrix4(new THREE.Matrix4().set(1, k, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1))
    const s = 2.4 / 688
    geo.scale(s, s, s)
    return geo
  }, [])
}

function ChromeE({ quality }: { quality: SceneProps['quality'] }) {
  const geo = useEGeometry()
  return (
    <mesh geometry={geo}>
      {quality === 'high' ? (
        <meshPhysicalMaterial
          color="#f3f4f7"
          metalness={1}
          roughness={0.13}
          clearcoat={1}
          clearcoatRoughness={0.08}
          envMapIntensity={1.35}
        />
      ) : (
        <meshStandardMaterial color="#f3f4f7" metalness={1} roughness={0.16} envMapIntensity={1.35} />
      )}
    </mesh>
  )
}

/* ---------------- Estrela de 4 pontas ---------------- */

function useStarGeometry() {
  return useMemo(() => {
    // "M0 -50 C5 -12 12 -5 50 0 C12 5 5 12 0 50 C-5 12 -12 5 -50 0 C-12 -5 -5 -12 0 -50Z" (y invertido)
    const s = new THREE.Shape()
    s.moveTo(0, 50)
    s.bezierCurveTo(5, 12, 12, 5, 50, 0)
    s.bezierCurveTo(12, -5, 5, -12, 0, -50)
    s.bezierCurveTo(-5, -12, -12, -5, -50, 0)
    s.bezierCurveTo(-12, 5, -5, 12, 0, 50)
    const g = new THREE.ShapeGeometry(s, 12)
    g.scale(1 / 50, 1 / 50, 1)
    return g
  }, [])
}

function Star({ glowTex, still }: { glowTex: THREE.Texture; still: boolean }) {
  const geo = useStarGeometry()
  const ref = useRef<THREE.Group>(null)
  const glow = useRef<THREE.SpriteMaterial>(null)
  useFrame(({ clock }) => {
    if (still || !ref.current) return
    const t = clock.elapsedTime
    const p = 0.5 + 0.5 * Math.sin(t * 2.1)
    ref.current.scale.setScalar(0.3 * (0.92 + p * 0.16))
    ref.current.rotation.z = Math.sin(t * 0.7) * 0.08
    if (glow.current) glow.current.opacity = 0.55 + p * 0.35
  })
  const a = deg(9)
  const bb = useRef<THREE.Group>(null)
  const q = useMemo(() => new THREE.Quaternion(), [])
  // billboard: a estrela sempre de frente para a câmera
  useFrame(({ camera }) => {
    const g = bb.current
    if (!g?.parent) return
    g.parent.getWorldQuaternion(q).invert()
    g.quaternion.copy(q.multiply(camera.quaternion))
  })
  return (
    <group ref={bb} position={[R * Math.cos(a), R * Math.sin(a), 0]}>
      <group ref={ref} scale={0.3}>
        <mesh geometry={geo}>
          <meshBasicMaterial color={new THREE.Color('#ffffff').multiplyScalar(3)} toneMapped={false} />
        </mesh>
      </group>
      <sprite scale={1.3}>
        <spriteMaterial ref={glow} map={glowTex} color="#d9b8ff" transparent opacity={0.7} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
    </group>
  )
}

/* ---------------- Anel neon em órbita ---------------- */

function OrbitRing({ quality, glowTex, still }: { quality: SceneProps['quality']; glowTex: THREE.Texture; still: boolean }) {
  const comet = useRef<THREE.Group>(null)
  const core = useMemo(() => new THREE.Color(PURPLE), [])
  useFrame((_, dt) => {
    if (still || !comet.current) return
    comet.current.rotation.z -= Math.min(dt, 0.05) * 0.55
  })
  const trail = [0, 1, 2, 3, 4, 5, 6, 7]
  return (
    // SVG: rotate(-20) e elipse 230×80 → anel inclinado ~70° e girado 20°
    <group rotation-z={deg(20)}>
      <group rotation-x={-deg(70)}>
        <mesh>
          <torusGeometry args={[R, 0.045, 16, 240]} />
          <meshBasicMaterial color={core} toneMapped={false} />
        </mesh>
        {/* halos do neon: brilho na cor exata da marca, com ou sem bloom */}
        <mesh>
          <torusGeometry args={[R, 0.075, 12, 200]} />
          <meshBasicMaterial color="#C48BFF" transparent opacity={0.35} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
        </mesh>
        <mesh>
          <torusGeometry args={[R, 0.18, 12, 180]} />
          <meshBasicMaterial color={PURPLE} transparent opacity={0.2} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
        </mesh>
        <mesh>
          <torusGeometry args={[R, 0.42, 10, 160]} />
          <meshBasicMaterial color={PURPLE} transparent opacity={0.06} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
        </mesh>
        {/* cometa de luz percorrendo o anel: é o que mostra o giro */}
        <group ref={comet} rotation-z={deg(200)}>
          {trail.map((i) => {
            const a = -i * 0.045
            return (
              <mesh key={i} position={[R * Math.cos(a), R * Math.sin(a), 0]} scale={0.075 * (1 - i / 9)}>
                <sphereGeometry args={[1, 12, 12]} />
                <meshBasicMaterial color={new THREE.Color('#e9d6ff').multiplyScalar(quality === 'high' ? 3 - i * 0.3 : 1)} toneMapped={false} transparent opacity={1 - i / 9} />
              </mesh>
            )
          })}
          <sprite position={[R, 0, 0]} scale={0.9}>
            <spriteMaterial map={glowTex} color={PURPLE} transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} />
          </sprite>
        </group>
        <Star glowTex={glowTex} still={still} />
      </group>
    </group>
  )
}

/* ---------------- Fundo: poeira estelar e órbitas finas ---------------- */

function Particles({ count, tex, still }: { count: number; tex: THREE.Texture; still: boolean }) {
  const ref = useRef<THREE.Points>(null)
  const geo = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const purple = new THREE.Color(PURPLE)
    const lilac = new THREE.Color('#C48BFF')
    const white = new THREE.Color('#ffffff')
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 16
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th)
      pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.7
      pos[i * 3 + 2] = -Math.abs(r * Math.cos(ph)) + 2
      const c = Math.random() < 0.45 ? white : Math.random() < 0.5 ? purple : lilac
      col.set([c.r, c.g, c.b], i * 3)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('color', new THREE.BufferAttribute(col, 3))
    return g
  }, [count])
  useFrame((_, dt) => {
    if (still || !ref.current) return
    ref.current.rotation.y += Math.min(dt, 0.05) * 0.012
    ref.current.rotation.x += Math.min(dt, 0.05) * 0.004
  })
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.09} map={tex} vertexColors transparent opacity={0.85} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  )
}

function FaintOrbits({ still }: { still: boolean }) {
  const ref = useRef<THREE.Group>(null)
  const orbits = useMemo(
    () =>
      [
        { r: 4.4, tilt: -72, rot: 16, op: 0.32 },
        { r: 6.6, tilt: -66, rot: 24, op: 0.2 },
        { r: 9.5, tilt: -74, rot: 12, op: 0.14 },
      ].map((o) => {
        const pts = new THREE.EllipseCurve(0, 0, o.r, o.r, 0, Math.PI * 2).getPoints(180)
        const g = new THREE.BufferGeometry().setFromPoints(pts)
        return { ...o, g }
      }),
    [],
  )
  useFrame((_, dt) => {
    if (still || !ref.current) return
    ref.current.children.forEach((c, i) => (c.rotation.y += Math.min(dt, 0.05) * 0.02 * (i % 2 ? -1 : 1)))
  })
  return (
    <group ref={ref} position={[0, 0, -1.5]}>
      {orbits.map((o, i) => (
        <group key={i} rotation-z={deg(o.rot)}>
          <lineLoop geometry={o.g} rotation-x={deg(o.tilt)}>
            <lineBasicMaterial color={PURPLE} transparent opacity={o.op} depthWrite={false} />
          </lineLoop>
        </group>
      ))}
    </group>
  )
}

/* ---------------- Composição + interação ---------------- */

function Rig({ quality, still, glowTex }: { quality: SceneProps['quality']; still: boolean; glowTex: THREE.Texture }) {
  const root = useRef<THREE.Group>(null)
  const tilt = useRef<THREE.Group>(null)
  const { size, camera } = useThree()
  const smooth = useRef({ x: 0, y: 0, s: 0 })

  useFrame(({ clock }, rawDt) => {
    if (!root.current || !tilt.current) return
    const dt = Math.min(rawDt, 0.05) // ao voltar pra tela depois de pausado, evita um "tranco"
    const aspect = size.width / size.height
    const vh = 2 * Z0 * Math.tan(deg(FOV / 2))
    const vw = vh * aspect
    const wide = input.wide
    // Desktop: E à direita do texto. Celular: E em cima, texto embaixo.
    const freeMid = (input.freeTop + input.freeBottom) / 2
    const freeH = (input.freeBottom - input.freeTop) * vh
    const x = wide ? vw * 0.25 : 0
    const y = wide ? 0.05 : (0.5 - freeMid) * vh
    const scale = wide ? Math.min(1.1, (vw * 0.46) / 6, vh / 3.6) : Math.min(1, (vw * 1.02) / 5.5, freeH / 3)

    const k = still ? 1 : 1 - Math.pow(0.001, dt) // suavização independente do FPS
    const m = smooth.current
    m.x += (input.x - m.x) * k * 0.6
    m.y += (input.y - m.y) * k * 0.6
    m.s += (input.scroll - m.s) * (still ? 1 : k)

    const t = still ? 0 : clock.elapsedTime
    // ao rolar, o E vai para o centro enquanto a câmera se afasta
    const e = m.s * m.s * (3 - 2 * m.s)
    root.current.position.set(x * (1 - e), y * (1 - e), 0)
    root.current.scale.setScalar(scale)
    // rolagem: o E gira e a câmera se afasta
    root.current.rotation.y = m.s * Math.PI * 2
    tilt.current.rotation.y = -0.18 + m.x * 0.38 + Math.sin(t * 0.45) * 0.1
    tilt.current.rotation.x = 0.06 + m.y * 0.22 + Math.sin(t * 0.6) * 0.04
    tilt.current.position.y = Math.sin(t * 0.9) * 0.06

    camera.position.z = Z0 + m.s * 9
    camera.position.x = m.x * 0.25
    camera.position.y = -m.y * 0.15
    camera.lookAt(0, 0, 0)
  })

  return (
    <group ref={root}>
      <group ref={tilt}>
        <ChromeE quality={quality} />
        <OrbitRing quality={quality} glowTex={glowTex} still={still} />
      </group>
      {/* brilho roxo atrás do E */}
      <sprite position={[0, 0, -2.5]} scale={[11, 8, 1]}>
        <spriteMaterial map={glowTex} color={PURPLE} transparent opacity={0.28} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
    </group>
  )
}

/** Mede o FPS nos primeiros segundos; se estiver travando, avisa para simplificar a cena. */
function PerfGuard({ onSlow }: { onSlow: () => void }) {
  const st = useRef({ n: 0, t: 0, done: false })
  useFrame((_, dt) => {
    const s = st.current
    if (s.done) return
    s.n++
    if (s.n <= 20) return // ignora os primeiros quadros (compilação de shaders)
    s.t += dt
    if (s.n >= 110) {
      s.done = true
      if (s.t / 90 > 1 / 28) onSlow()
    }
  })
  return null
}

function ReadySignal({ onReady }: { onReady: () => void }) {
  const done = useRef(false)
  useFrame(() => {
    if (done.current) return
    done.current = true
    requestAnimationFrame(onReady)
  })
  return null
}

export default function HeroScene({ quality, paused, still, onReady, onSlow }: SceneProps) {
  const glowTex = useMemo(() => makeGlowTexture(), [])
  const dotTex = useMemo(() => makeGlowTexture(64, 'rgba(255,255,255,1)', 'rgba(255,255,255,0.6)'), [])
  useEffect(() => startInputListeners(), [])
  const high = quality === 'high'

  return (
    <Canvas
      dpr={high ? [1, 2] : [1, 1.5]}
      frameloop={paused ? 'never' : still ? 'demand' : 'always'}
      camera={{ position: [0, 0, Z0], fov: FOV, near: 0.1, far: 80 }}
      gl={{ antialias: !high, alpha: false, powerPreference: 'high-performance', stencil: false }}
      aria-hidden="true"
    >
      <color attach="background" args={['#08080A']} />
      <fog attach="fog" args={['#08080A', 14, 30]} />
      <Suspense fallback={null}>
        <StudioEnv />
        <Rig quality={quality} still={still} glowTex={glowTex} />
        <Particles count={high ? 1400 : 450} tex={dotTex} still={still} />
        <FaintOrbits still={still} />
        {high && <Effects />}
        <ReadySignal onReady={onReady} />
        {!still && !force3D() && <PerfGuard onSlow={onSlow} />}
      </Suspense>
    </Canvas>
  )
}
