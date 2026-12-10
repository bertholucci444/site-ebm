import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { hero } from '../data/site'
import { canRun3D, isSmallScreen, prefersReducedMotion } from '../lib/device'
import { gsap, scrollToHash } from '../lib/motion'
import { input, WIDE_QUERY } from '../three/input'
import { Icon, Sparkle } from './Icon'
import { Magnetic } from './Magnetic'
import { WaButton } from './WaButton'

const HeroScene = lazy(() => import('../three/HeroScene'))

/** Espera a página carregar e o navegador ficar ocioso antes de baixar o 3D. */
function whenIdle(cb: () => void) {
  const go = () => {
    const ric = (window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback
    if (ric) ric(cb, { timeout: 2500 })
    else setTimeout(cb, 600)
  }
  if (document.readyState === 'complete') go()
  else window.addEventListener('load', go, { once: true })
}

export function Hero() {
  const wrap = useRef<HTMLElement>(null)
  const copy = useRef<HTMLDivElement>(null)
  const [load3D, setLoad3D] = useState(false)
  const [ready, setReady] = useState(false)
  const [inView, setInView] = useState(true)
  const [quality, setQuality] = useState<'high' | 'low'>(() => (isSmallScreen() ? 'low' : 'high'))
  const [still] = useState(prefersReducedMotion)

  // carrega a cena 3D só depois que a página já está de pé
  useEffect(() => {
    if (!canRun3D()) return
    let cancelled = false
    const start = () => !cancelled && setLoad3D(true)
    if (isSmallScreen()) {
      // celular: carrega no primeiro toque/rolagem ou depois de um respiro
      const evs = ['pointerdown', 'touchstart', 'scroll', 'keydown'] as const
      const once = () => {
        evs.forEach((e) => window.removeEventListener(e, once))
        start()
      }
      evs.forEach((e) => window.addEventListener(e, once, { passive: true, once: true }))
      whenIdle(() => setTimeout(once, 3500))
    } else whenIdle(start)
    return () => {
      cancelled = true
    }
  }, [])

  // progresso da rolagem do hero (alimenta a câmera) + saída do texto
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    // celular: mede o espaço livre acima do texto para posicionar o E
    const stage = el.querySelector<HTMLElement>('.sticky')!
    const mq = window.matchMedia(WIDE_QUERY)
    const measure = () => {
      const h = stage.clientHeight
      // offsetTop ignora as animações (transform) do texto: a medida não muda no meio da rolagem
      const rel = copy.current ? copy.current.offsetTop + (copy.current.offsetParent as HTMLElement | null)!.offsetTop : h * 0.4
      const nav = document.getElementById('barra-topo')?.offsetHeight ?? 64
      const bottom = Math.max(nav + h * 0.15, rel - 8)
      input.wide = mq.matches
      input.freeTop = nav / h
      input.freeBottom = bottom / h
      // a imagem de espera usa a mesma faixa que o 3D: nada "pula" quando um troca pelo outro
      stage.style.setProperty('--free-top', `${nav}px`)
      stage.style.setProperty('--free-h', `${bottom - nav}px`)
    }
    mq.addEventListener('change', measure)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: '100px' })
    io.observe(el)
    const ctx = gsap.context(() => {
      gsap.to(input, {
        scroll: 1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: true },
      })
      if (!prefersReducedMotion()) {
        gsap.to(copy.current, {
          yPercent: -18,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top top', end: '70% bottom', scrub: true },
        })
        gsap.from('[data-hero-in]', { y: 24, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.08, delay: 0.35 })
      }
    }, el)
    return () => {
      io.disconnect()
      ro.disconnect()
      mq.removeEventListener('change', measure)
      ctx.revert()
    }
  }, [])

  return (
    <section ref={wrap} id="topo" aria-labelledby="hero-title" className="relative h-[165svh]">
      <div className="sticky top-0 h-[100svh] min-h-[600px] low:min-h-0 overflow-hidden">
        {/* palco 3D */}
        <div className="absolute inset-0" aria-hidden="true">
          <div
            className={`hero-fallback absolute inset-x-0 top-[var(--free-top,64px)] h-[var(--free-h,35%)] flex items-center justify-center px-[2vw] wide:inset-y-0 wide:top-0 wide:h-full wide:justify-end wide:pr-[4.5vw] transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`}
          >
            <img
              src="img/ebm-simbolo.svg"
              width={512}
              height={300}
              alt=""
              fetchPriority="high"
              className="h-full max-h-full w-auto max-w-full object-contain wide:h-auto wide:w-[41vw] wide:max-w-[620px] wide:max-h-[70svh]"
            />
          </div>
          {load3D && (
            <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}>
              <Suspense fallback={null}>
                <HeroScene
                  key={quality}
                  quality={quality}
                  paused={!inView}
                  still={still}
                  onReady={() => setReady(true)}
                  onSlow={() => {
                    // travando: primeiro tira o bloom; se já está leve, volta para a imagem estática
                    // (a imagem de espera volta enquanto a cena recomeça: sem piscar preto)
                    setReady(false)
                    if (quality === 'high') setQuality('low')
                    else {
                      setLoad3D(false)
                    }
                  }}
                />
              </Suspense>
            </div>
          )}
          {/* degradê para o texto ler bem sobre a cena */}
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/70 to-transparent wide:inset-y-0 wide:left-0 wide:right-auto wide:h-auto wide:w-3/5 wide:bg-gradient-to-r wide:from-ink/90 wide:via-ink/40" />
        </div>

        {/* texto */}
        <div className="relative z-10 h-full container-x px-5 md:px-8 flex flex-col justify-end wide:justify-center pb-[max(2.25rem,env(safe-area-inset-bottom))] short:pb-6 wide:pb-0 wide:pt-16 pointer-events-none">
          <div ref={copy} className="max-w-xl wide:max-w-[46%] low:max-w-[52%] pointer-events-auto">
            <p className="rotulo mb-5 short:mb-3 low:hidden flex items-center gap-2 text-[0.68rem] md:text-xs" data-hero-in>
              <Sparkle className="size-2.5 text-roxo" />
              {hero.rotulo}
            </p>
            <h1 id="hero-title" className="display text-[clamp(3rem,14.5vw,7.25rem)] short:text-[min(13vw,7.2svh)] wide:text-[clamp(2.2rem,min(7vw,13svh),7.25rem)] low:text-[min(6.2vw,11svh)]" data-hero-in>
              {hero.tituloLinha1}
              <br />
              {hero.tituloLinha2Antes} <span className="glow-text">{hero.tituloDestaque}</span>
            </h1>
            <p className="mt-5 md:mt-7 short:mt-3 low:mt-3 text-[0.98rem] md:text-lg short:text-[0.92rem] low:text-[0.82rem] low:leading-snug leading-relaxed text-texto/90 max-w-md md:max-w-lg" data-hero-in>
              {hero.subtitulo}
            </p>
            <div className="mt-7 short:mt-5 low:mt-4 flex flex-col sm:flex-row gap-3" data-hero-in>
              <WaButton label={hero.botaoPrincipal} className="w-full sm:w-auto low:!min-h-11 low:!py-2 low:text-sm low:whitespace-nowrap" full />
              <Magnetic className="w-full sm:w-auto short:hidden low:hidden">
                <a
                  href="#servicos"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToHash('#servicos')
                  }}
                  className="btn btn-ghost w-full sm:w-auto"
                >
                  {hero.botaoSecundario}
                  <Icon name="arrow" className="size-5 rotate-90" />
                </a>
              </Magnetic>
            </div>
            <p className="mt-5 text-[0.8rem] text-cinza flex items-center gap-2 short:hidden low:hidden" data-hero-in>
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-roxo opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-roxo-claro" />
              </span>
              {hero.selo}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
