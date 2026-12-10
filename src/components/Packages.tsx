import { useRef } from 'react'
import { mensagens, mostrarPrecos, pacotes, pacotesSecao, type Pacote } from '../data/site'
import { brl, waLink } from '../lib/wa'
import { Icon, Sparkle } from './Icon'
import { SectionHead } from './SectionHead'
import { Tilt } from './Tilt'
import { AddToCart } from './AddToCart'

function Card({ p }: { p: Pacote }) {
  const hl = !!p.destaque
  const economia = p.price !== null && p.avulso !== null ? p.avulso - p.price : null
  return (
    <article
      className={`relative flex h-full flex-col overflow-hidden rounded-[2rem] p-6 md:p-8 ${
        hl
          ? 'bg-[radial-gradient(120%_80%_at_80%_0%,#b965ff_0%,#8f2df0_45%,#5b16a8_100%)] text-white shadow-[0_30px_100px_-30px_rgba(166,60,255,.9)] ring-1 ring-roxo-claro/60'
          : 'glass'
      }`}
    >
      {hl && (
        <svg aria-hidden="true" viewBox="0 0 400 200" className="pointer-events-none absolute -right-24 -top-10 w-[150%] opacity-40">
          <ellipse cx="200" cy="100" rx="190" ry="55" transform="rotate(-20 200 100)" fill="none" stroke="#fff" strokeWidth="1.2" />
        </svg>
      )}
      <div className="relative mb-5 flex flex-wrap items-center gap-2">
        <span className={`rounded-full px-3 py-1 text-[0.68rem] font-extrabold uppercase tracking-[0.16em] ${hl ? 'bg-ink/30 text-white' : 'border border-line text-roxo-claro'}`}>{p.categoria}</span>
        {hl && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[0.68rem] font-extrabold tracking-[0.16em] text-[#5b16a8]">
            <Sparkle className="size-2.5" /> MAIS ESCOLHIDO
          </span>
        )}
      </div>
      <h3 className="relative display text-[1.75rem] md:text-[2rem]">{p.nome}</h3>
      <p className={`relative mt-3 text-base leading-relaxed ${hl ? 'text-white/90' : 'text-cinza'}`}>{p.inclui}</p>

      {mostrarPrecos && (
        <div className="relative mt-6">
          <p className="display text-[3rem] leading-none">{p.price === null ? <span className="text-2xl">Sob consulta</span> : <><span className="mr-1 align-top text-xl">R$</span>{p.price}</>}</p>
          {economia !== null && economia > 0 && (
            <p className={`mt-3 text-sm ${hl ? 'text-white/85' : 'text-cinza'}`}>
              Avulso sairia <s className="font-bold">R$ {p.avulso}</s> · economia de R$ {economia}
            </p>
          )}
        </div>
      )}
      <div className="flex-1" />
      <div className="relative mt-8">
        <AddToCart id={`p:${p.nome}`} nome={p.nome} tipo="Pacote" price={p.price} variant={hl ? 'bigWhite' : 'big'} />
        <a
          href={waLink(mensagens.servico(p.nome))}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-2 flex min-h-11 items-center justify-center gap-2 rounded-full text-sm font-bold underline-offset-4 hover:underline ${hl ? 'text-white' : 'text-texto'}`}
        >
          <Icon name="chat" className="size-4" /> ou pedir direto no WhatsApp
          <span className="sr-only">: {p.nome}{mostrarPrecos ? `, ${brl(p.price)}` : ''} (abre em nova aba)</span>
        </a>
      </div>
    </article>
  )
}

export function Packages() {
  const track = useRef<HTMLUListElement>(null)
  const go = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('li')
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 300) + 16), behavior: 'smooth' })
  }
  return (
    <section id="pacotes" aria-labelledby="pacotes-title" className="section bg-card/40">
      <div className="container-x">
        <div className="flex items-end justify-between gap-6">
          <SectionHead rotulo={pacotesSecao.rotulo} titulo={pacotesSecao.titulo} sub={`${pacotes.length} combinações de posts, stories, logo, banner, site, slides e análise de mercado.`} id="pacotes-title" />
          <div className="mb-14 hidden gap-2 max-md:flex">
            <button type="button" onClick={() => go(-1)} className="grid size-11 place-items-center rounded-full border border-line text-white hover:border-roxo" aria-label="Pacote anterior">
              <Icon name="left" className="size-5" />
            </button>
            <button type="button" onClick={() => go(1)} className="grid size-11 place-items-center rounded-full border border-line text-white hover:border-roxo" aria-label="Próximo pacote">
              <Icon name="right" className="size-5" />
            </button>
          </div>
        </div>
        {/* celular: carrossel de arrastar · tablet e computador: grade */}
        <ul
          ref={track}
          className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-3"
          aria-label="Pacotes"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') go(1)
            if (e.key === 'ArrowLeft') go(-1)
          }}
        >
          {pacotes.map((p) => (
            <li key={p.nome} className="w-[84%] shrink-0 snap-center md:w-auto" data-reveal>
              <Tilt max={4} className="h-full">
                <Card p={p} />
              </Tilt>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
