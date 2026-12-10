import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { filtrosPortfolio, portfolio, portfolioSecao, type FiltroPortfolio } from '../data/site'
import { gsap, ScrollTrigger } from '../lib/motion'
import { prefersReducedMotion } from '../lib/device'
import { SectionHead } from './SectionHead'
import { Lightbox } from './Lightbox'
import { OrbitLine } from './OrbitLine'
import { Icon, Sparkle } from './Icon'
import { waLink } from '../lib/wa'

export const img = (arquivo: string, size: '480' | '960' | 'full') => `img/portfolio/${arquivo}-${size}.webp`

/** Enquanto não há trabalhos cadastrados: espaços elegantes "em breve" */
function EmBreve() {
  const tiles = ['aspect-[4/5]', 'aspect-[9/16]', 'aspect-[4/5]', 'aspect-[16/10]', 'aspect-[4/5]', 'aspect-[4/5]']
  return (
    <div>
      <ul className="columns-2 gap-3 md:columns-3 md:gap-5 [&>li]:mb-3 md:[&>li]:mb-5" aria-hidden="true">
        {tiles.map((t, i) => (
          <li key={i} className={`relative break-inside-avoid overflow-hidden rounded-2xl border border-dashed border-line bg-card/60 ${t}`}>
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full opacity-60" preserveAspectRatio="xMidYMid slice">
              <ellipse cx="100" cy="100" rx="88" ry="26" transform={`rotate(${-20 + i * 7} 100 100)`} fill="none" stroke="#A63CFF" strokeOpacity=".5" strokeWidth="1" />
            </svg>
            <span className="absolute inset-0 grid place-items-center">
              <span className="flex flex-col items-center gap-2 text-cinza">
                <Sparkle className="size-4 text-roxo-claro" />
                <span className="text-[0.7rem] font-bold uppercase tracking-[0.18em]">Em breve</span>
              </span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex flex-col items-start gap-4 text-texto sm:flex-row sm:items-center">
        Estou separando os trabalhos novos pra mostrar aqui. Quer ver exemplos agora?
        <a href={waLink('Oi, Eduardo! Vi no site e queria ver alguns trabalhos seus.')} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-11 !py-2 text-sm">
          <Icon name="chat" className="size-4" /> Pedir exemplos no WhatsApp
        </a>
      </p>
    </div>
  )
}

export function Portfolio() {
  const [filtro, setFiltro] = useState<FiltroPortfolio | 'Todos'>('Todos')
  const [aberto, setAberto] = useState<number | null>(null)
  const grid = useRef<HTMLUListElement>(null)
  const lista = useMemo(() => (filtro === 'Todos' ? portfolio : portfolio.filter((p) => p.filtro === filtro)), [filtro])

  // revela as imagens ao rolar (e de novo ao trocar o filtro)
  useLayoutEffect(() => {
    const el = grid.current
    if (!el || prefersReducedMotion()) return
    const items = el.querySelectorAll('li')
    const ctx = gsap.context(() => {
      gsap.set(items, { clipPath: 'inset(100% 0 0 0)', y: 40 })
      ScrollTrigger.batch(items, {
        start: 'top 92%',
        once: true,
        onEnter: (b) => gsap.to(b, { clipPath: 'inset(0% 0 0 0)', y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 }),
      })
    }, el)
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [lista])

  const filtros: (FiltroPortfolio | 'Todos')[] = ['Todos', ...filtrosPortfolio]

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="section">
      <OrbitLine className="top-1/3 opacity-60" flip />
      <div className="container-x relative">
        <SectionHead rotulo={portfolioSecao.rotulo} titulo={portfolioSecao.titulo} id="portfolio-title" />
        {portfolio.length === 0 ? (
          <EmBreve />
        ) : (
        <>
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2 -mx-5 px-5 md:mx-0 md:px-0 [scrollbar-width:none]" role="group" aria-label="Filtrar trabalhos" data-reveal>
          {filtros.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filtro === f}
              onClick={() => setFiltro(f)}
              className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-bold transition-all ${
                filtro === f ? 'border-roxo bg-roxo-botao text-white' : 'border-[#4a4b52] bg-card text-white hover:border-roxo'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <ul ref={grid} className="columns-2 gap-3 md:columns-3 md:gap-5 [&>li]:mb-5 md:[&>li]:mb-7" aria-live="polite">
          {lista.map((p, i) => {
            const tall = p.h / p.w > 1.8
            return (
              <li key={p.arquivo} className="break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setAberto(i)}
                  className="group block w-full text-left"
                  aria-label={`Ampliar: ${p.titulo}`}
                >
                  <span className="relative block overflow-hidden rounded-2xl border border-line bg-card transition-[border-color,box-shadow] duration-300 group-hover:border-roxo group-hover:shadow-[0_0_40px_-10px_rgba(166,60,255,.6)]">
                    <img
                      src={img(p.arquivo, '480')}
                      srcSet={`${img(p.arquivo, '480')} 480w, ${img(p.arquivo, '960')} 960w`}
                      sizes="(min-width: 1216px) 380px, (min-width: 768px) 31vw, 46vw"
                      width={p.w}
                      height={tall ? Math.round(p.w * 1.6) : p.h}
                      alt={p.titulo}
                      loading="lazy"
                      decoding="async"
                      className={`block w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] ${tall ? 'aspect-[10/16]' : ''}`}
                    />
                    <span aria-hidden="true" className="absolute right-2.5 top-2.5 grid size-9 place-items-center rounded-full bg-ink/70 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Icon name="plus" className="size-4" />
                    </span>
                  </span>
                  <span className="mt-2.5 block px-1">
                    <span className="block text-[0.65rem] font-bold uppercase tracking-[0.16em] text-roxo-claro">{p.filtro}</span>
                    <span className="mt-0.5 block text-sm md:text-[0.95rem] font-bold text-white leading-snug">{p.titulo}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
        </>
        )}
        {/*
          DEPOIMENTOS: quando um cliente mandar um depoimento, ele entra aqui.
          Exemplo (descomente e troque os textos):
          <figure className="glass mt-12 rounded-3xl p-8 max-w-2xl">
            <blockquote className="text-lg text-white">"Texto do depoimento do cliente."</blockquote>
            <figcaption className="mt-4 rotulo">Nome do cliente · Nome da loja</figcaption>
          </figure>
        */}
      </div>
      {aberto !== null && <Lightbox items={lista} index={aberto} onIndex={setAberto} onClose={() => setAberto(null)} />}
    </section>
  )
}
