import { useState } from 'react'
import { mensagens, mostrarPrecos, pacotes, pacotesSecao, type Pacote } from '../data/site'
import { brl, waLink } from '../lib/wa'
import { Icon } from './Icon'
import { SectionHead } from './SectionHead'
import { AddToCart } from './AddToCart'

function Card({ p }: { p: Pacote }) {
  const hl = !!p.destaque
  const economia = p.price !== null && p.avulso !== null ? p.avulso - p.price : 0
  return (
    <article className={`flex h-full flex-col rounded-3xl p-6 md:p-7 ${hl ? 'bg-[linear-gradient(160deg,var(--color-roxo-topo),var(--color-roxo-meio))] text-white shadow-[0_24px_70px_-30px_color-mix(in_srgb,var(--color-roxo)_90%,transparent)]' : 'glass'}`}>
      <p className={`text-xs font-extrabold uppercase tracking-[0.14em] ${hl ? 'text-white' : 'text-roxo-claro'}`}>
        {p.categoria}
        {hl && <span className="ml-2 rounded-full bg-white px-2.5 py-1 text-[0.65rem] text-roxo-fundo">MAIS ESCOLHIDO</span>}
      </p>
      <h3 className="mt-3 text-2xl font-extrabold leading-tight text-white">{p.nome}</h3>
      {mostrarPrecos && (
        <p className="mt-3">
          <span className="display text-4xl">{brl(p.price)}</span>
          {economia > 0 && (
            <span className={`mt-1 block text-sm ${hl ? 'text-white/90' : 'text-cinza'}`}>
              Avulso sairia <s>R$ {p.avulso}</s> · economia de R$ {economia}
            </span>
          )}
        </p>
      )}
      <ul className="mt-4 flex-1 space-y-2">
        {p.inclui.split(' + ').map((x) => (
          <li key={x} className={`flex gap-2.5 text-[0.95rem] leading-snug ${hl ? 'text-white' : 'text-texto'}`}>
            <Icon name="check" className={`mt-0.5 size-4 shrink-0 ${hl ? 'text-white' : 'text-roxo-claro'}`} />
            <span className="first-letter:uppercase">{x}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <AddToCart id={`p:${p.nome}`} nome={p.nome} tipo="Pacote" price={p.price} variant={hl ? 'branco' : 'grande'} />
        <a
          href={waLink(mensagens.servico(p.nome))}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-1 flex min-h-11 items-center justify-center gap-2 text-sm font-bold hover:underline ${hl ? 'text-white' : 'text-texto'}`}
        >
          <Icon name="chat" className="size-4" /> Pedir no WhatsApp
          <span className="sr-only">: {p.nome} (abre em nova aba)</span>
        </a>
      </div>
    </article>
  )
}

export function Packages() {
  const [tudo, setTudo] = useState(false)
  return (
    <section id="pacotes" aria-labelledby="pacotes-title" className="section bg-card/40">
      <div className="container-x">
        <SectionHead rotulo={pacotesSecao.rotulo} titulo={pacotesSecao.titulo} sub={pacotesSecao.sub} id="pacotes-title" />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" aria-label="Pacotes">
          {(tudo ? pacotes : pacotes.slice(0, 3)).map((p) => (
            <li key={p.nome}>
              <Card p={p} />
            </li>
          ))}
        </ul>
        {!tudo && pacotes.length > 3 && (
          <button type="button" onClick={() => setTudo(true)} className="btn btn-ghost mx-auto mt-8 flex">
            Ver os {pacotes.length} pacotes
          </button>
        )}
      </div>
    </section>
  )
}
