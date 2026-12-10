import { useRef, useState, useEffect } from 'react'
import { mensagens, mostrarPrecos, servicos, servicosSecao } from '../data/site'
import { brl, waLink } from '../lib/wa'
import { gsap, ScrollTrigger } from '../lib/motion'
import { prefersReducedMotion } from '../lib/device'
import { Icon } from './Icon'
import { SectionHead } from './SectionHead'
import { Tilt } from './Tilt'
import { AddToCart } from './AddToCart'
import { OrbitLine } from './OrbitLine'

export function Services() {
  const [tab, setTab] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const grid = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  // cards entram em sequência quando troca de aba
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (prefersReducedMotion() || !grid.current) return
    gsap.fromTo(grid.current.querySelectorAll('[data-reveal]'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'expo.out', stagger: 0.05 })
    ScrollTrigger.refresh()
  }, [tab])

  const onKey = (e: React.KeyboardEvent) => {
    const n = servicos.length
    let next = tab
    if (e.key === 'ArrowRight') next = (tab + 1) % n
    else if (e.key === 'ArrowLeft') next = (tab - 1 + n) % n
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = n - 1
    else return
    e.preventDefault()
    setTab(next)
    tabs.current[next]?.focus()
  }

  const grupo = servicos[tab]
  const verPreco = mostrarPrecos && !grupo.semPreco
  const msg = grupo.mensagem ?? mensagens.servico
  const rotuloWhats = grupo.botaoWhats ?? 'Pedir só esse no WhatsApp'

  return (
    <section id="servicos" aria-labelledby="servicos-title" className="section">
      <OrbitLine className="top-24 opacity-70" />
      <div className="container-x relative">
        <SectionHead rotulo="SERVIÇOS" titulo={servicosSecao.titulo} sub={mostrarPrecos ? servicosSecao.subtituloComPrecos : servicosSecao.subtitulo} id="servicos-title" />

        <div role="tablist" aria-label="Grupos de serviços" className="mb-8 flex gap-2 overflow-x-auto pb-2 -mx-5 px-5 md:mx-0 md:px-0 [scrollbar-width:none]" onKeyDown={onKey} data-reveal>
          {servicos.map((g, i) => (
            <button
              key={g.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              role="tab"
              id={`tab-${g.id}`}
              aria-selected={tab === i}
              aria-controls={`painel-${g.id}`}
              tabIndex={tab === i ? 0 : -1}
              onClick={() => setTab(i)}
              className={`shrink-0 rounded-full border px-5 py-3 text-sm font-bold transition-all duration-300 ${
                tab === i ? 'border-roxo bg-roxo-botao text-white shadow-[0_0_30px_-6px_rgba(166,60,255,.8)]' : 'border-[#4a4b52] bg-card text-white hover:border-roxo'
              }`}
            >
              {g.titulo}
              <span className={`ml-2 text-xs ${tab === i ? 'text-white/85' : 'text-[#b9bcc3]'}`}>{g.itens.length}</span>
            </button>
          ))}
        </div>

        <div role="tabpanel" id={`painel-${grupo.id}`} aria-labelledby={`tab-${grupo.id}`}>
          {grupo.subtitulo && <p className="mb-6 text-base md:text-lg text-cinza max-w-xl">{grupo.subtitulo}</p>}
          <div ref={grid} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {grupo.itens.map((s) => (
              <Tilt key={s.nome} className="h-full" >
                <article data-reveal className="group glass relative flex h-full flex-col overflow-hidden rounded-3xl p-5 md:p-6 transition-[border-color,box-shadow] duration-300 hover:border-roxo hover:shadow-[0_0_0_1px_rgba(166,60,255,.35),0_20px_60px_-20px_rgba(166,60,255,.45)]">
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: 'radial-gradient(400px circle at var(--mx,50%) var(--my,0%), rgba(166,60,255,.14), transparent 45%)' }} />
                  <div className="relative flex items-center justify-between gap-4">
                    <span className="grid size-12 place-items-center rounded-2xl border border-line bg-ink/60 text-roxo-claro transition-colors group-hover:border-roxo/70 group-hover:text-roxo-claro">
                      <Icon name={s.icon} className="size-6" />
                    </span>
                    {verPreco && (
                    <p className={`display text-right ${s.price === null ? 'text-lg text-roxo-claro' : 'text-[2rem]'}`}>
                      {s.price === null ? 'Sob consulta' : <><span className="text-base align-top mr-0.5 text-cinza">R$</span>{s.price}</>}
                    </p>
                    )}
                  </div>
                  <h3 className="relative mt-4 md:mt-6 text-lg font-extrabold text-white leading-snug">{s.nome}</h3>
                  <p className="relative mt-1.5 text-[0.95rem] text-cinza leading-relaxed">{s.descricao}</p>
                  <div className="relative mt-5 flex flex-1 items-end gap-2 md:mt-6">
                    <AddToCart id={`s:${s.nome}`} nome={s.nome} tipo="Serviço" price={s.price} />
                    <a
                      href={waLink(msg(s.nome))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-white transition-colors hover:border-roxo"
                      aria-label={`${grupo.botaoWhats ? `${grupo.botaoWhats}: ${s.nome}` : `Pedir só ${s.nome} direto`} no WhatsApp${verPreco ? ` (${brl(s.price)})` : ''} (abre em nova aba)`}
                      title={rotuloWhats}
                    >
                      <Icon name="chat" className="size-[18px]" />
                    </a>
                  </div>
                </article>
              </Tilt>
            ))}
          </div>
          {grupo.aviso && <p className="mt-6 text-sm text-cinza max-w-xl">{grupo.aviso}</p>}
        </div>
      </div>
    </section>
  )
}
