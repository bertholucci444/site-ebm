import { useEffect, useRef, useState } from 'react'
import { hero } from '../data/site'
import { canRun3D, force3D, isSmallScreen, prefersReducedMotion } from '../lib/device'
import { scrollToHash } from '../lib/motion'
import { input, WIDE_QUERY } from '../three/input'
import type { Cena } from '../three/cena'
import { Icon } from './Icon'
import { WaButton } from './WaButton'

/** Chama `cb` quando a página terminou de carregar e o navegador está livre. */
function quandoLivre(cb: () => void) {
  const ir = () => ('requestIdleCallback' in window ? window.requestIdleCallback(cb, { timeout: 2500 }) : setTimeout(cb, 600))
  if (document.readyState === 'complete') ir()
  else window.addEventListener('load', ir, { once: true })
}

export function Hero() {
  const palco = useRef<HTMLElement>(null)
  const texto = useRef<HTMLDivElement>(null)
  const tela3d = useRef<HTMLDivElement>(null)
  const [pronto, setPronto] = useState(false)

  // mede onde o E fica e acompanha a rolagem (o E gira enquanto a pessoa desce)
  useEffect(() => {
    const el = palco.current
    if (!el) return
    const mq = window.matchMedia(WIDE_QUERY)
    const medir = () => {
      const h = el.clientHeight
      const nav = document.getElementById('barra-topo')?.offsetHeight ?? 64
      const base = Math.max(nav + h * 0.15, (texto.current?.offsetTop ?? h * 0.4) - 8)
      input.wide = mq.matches
      input.freeTop = nav / h
      input.freeBottom = base / h
      // a imagem de espera usa a mesma faixa do 3D: nada "pula" na troca
      el.style.setProperty('--free-top', `${nav}px`)
      el.style.setProperty('--free-h', `${base - nav}px`)
    }
    const rolar = () => (input.scroll = Math.min(1, Math.max(0, window.scrollY / el.clientHeight)))
    medir()
    rolar()
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    if (texto.current) ro.observe(texto.current)
    window.addEventListener('scroll', rolar, { passive: true })
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', rolar)
    }
  }, [])

  // carrega o 3D só depois que a página já está pronta
  useEffect(() => {
    if (!canRun3D()) return
    const pequeno = isSmallScreen()
    let cena: Cena | null = null
    let cancelado = false
    let visivel = true
    let comecou = false
    const io = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting
      cena?.pausar(!visivel)
    })
    if (palco.current) io.observe(palco.current)

    const comecar = async () => {
      if (comecou || cancelado) return
      comecou = true
      try {
        const { criarCena } = await import('../three/cena')
        if (cancelado || !tela3d.current) return
        cena = criarCena(tela3d.current, {
          leve: pequeno,
          parada: prefersReducedMotion(),
          vigiarFps: !force3D(),
          aoPronto: () => setPronto(true),
          aoTravar: () => {
            setPronto(false)
            const velha = cena
            cena = null
            setTimeout(() => velha?.destruir(), 700)
          },
        })
        cena.pausar(!visivel)
      } catch {
        /* sem 3D: a imagem parada continua no lugar */
      }
    }
    const eventos = ['pointerdown', 'scroll', 'keydown'] as const
    if (pequeno) {
      eventos.forEach((e) => window.addEventListener(e, comecar, { passive: true, once: true }))
      quandoLivre(() => setTimeout(comecar, 3500))
    } else quandoLivre(comecar)
    return () => {
      cancelado = true
      io.disconnect()
      eventos.forEach((e) => window.removeEventListener(e, comecar))
      cena?.destruir()
    }
  }, [])

  return (
    <section ref={palco} id="topo" aria-labelledby="hero-title" className="relative h-[94svh] min-h-[600px] overflow-hidden wide:h-[92svh] wide:max-h-[860px] low:min-h-0 low:h-[100svh]">
      <div className="absolute inset-0" aria-hidden="true">
        <div className={`hero-fallback absolute inset-x-0 top-[var(--free-top,108px)] flex h-[var(--free-h,24%)] items-center justify-center px-[2vw] transition-opacity duration-700 wide:inset-y-0 wide:h-full wide:justify-end wide:pr-[4.5vw] ${pronto ? 'opacity-0' : ''}`}>
          <img src="/img/ebm-simbolo.svg" width={512} height={300} alt="" fetchPriority="high" className="h-full max-h-full w-auto max-w-full object-contain wide:h-auto wide:max-h-[70svh] wide:w-[41vw] wide:max-w-[620px]" />
        </div>
        <div ref={tela3d} className={`absolute inset-0 transition-opacity duration-1000 ${pronto ? '' : 'opacity-0'}`} />
        {/* degradê: texto legível sobre a cena e passagem suave pra próxima seção */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/70 to-transparent wide:h-1/4 wide:via-ink/30" />
      </div>

      <div className="container-x relative flex h-full flex-col justify-end px-5 pb-8 md:px-8 short:pb-5 wide:justify-center wide:pb-0 wide:pt-16">
        <div ref={texto} className="relative max-w-xl wide:max-w-[46%] low:max-w-[44%]">
          <p className="rotulo mb-4 text-[0.68rem] md:text-xs short:mb-2.5 low:hidden">{hero.rotulo}</p>
          <h1 id="hero-title" className="display text-[clamp(3rem,14.5vw,7rem)] short:text-[min(13vw,7.2svh)] wide:text-[clamp(2.2rem,min(6.6vw,13svh),6.75rem)] low:text-[min(6.2vw,11svh)]">
            {hero.tituloLinha1}
            <br />
            {hero.tituloLinha2Antes} <span className="glow-text">{hero.tituloDestaque}</span>
          </h1>
          <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-texto md:mt-6 md:max-w-lg md:text-lg short:mt-3 short:text-[0.9rem] low:mt-3 low:text-[0.82rem] low:leading-snug">{hero.subtitulo}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row short:mt-4 low:mt-4">
            <WaButton label={hero.botaoPrincipal} className="w-full sm:w-auto wide:!px-5 wide:whitespace-nowrap low:!min-h-11 low:!py-2 low:text-sm" />
            <a
              href="#areas"
              onClick={(e) => {
                e.preventDefault()
                scrollToHash('#areas')
              }}
              className="btn btn-ghost whitespace-nowrap max-sm:hidden wide:!px-5 low:hidden"
            >
              {hero.botaoSecundario}
              <Icon name="arrow" className="size-5 rotate-90" />
            </a>
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-[0.8rem] font-semibold text-texto short:hidden low:hidden">
            {hero.garantias.map((g) => (
              <li key={g} className="flex items-center gap-1.5">
                <Icon name="check" className="size-3.5 text-cinza" /> {g}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
