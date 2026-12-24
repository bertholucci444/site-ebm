import { useEffect, useRef, useState } from 'react'
import { guiaChamada, mensagens, mostrarPrecos, servicos, servicosSecao, type GrupoServicos } from '../data/site'
import { brl, waLink } from '../lib/wa'
import { Icon } from './Icon'
import { SectionHead } from './SectionHead'
import { AddToCart } from './AddToCart'

/** Serviços de um grupo: adicionar ao pedido ou chamar direto. */
export function ListaServicos({ grupo, guia }: { grupo: GrupoServicos; guia?: boolean }) {
  const verPreco = mostrarPrecos && !grupo.semPreco
  // o convite pro guia ocupa as colunas que sobram na última linha
  const n = grupo.itens.length
  const sobra = `${n % 2 ? '' : 'md:col-span-2'} ${['xl:col-span-3', 'xl:col-span-2', 'xl:col-span-1'][n % 3]}`
  const msg = grupo.mensagem ?? mensagens.servico
  return (
    <ul className="surgir grid gap-2.5 md:grid-cols-2 md:gap-3 xl:grid-cols-3">
      {grupo.itens.map((s) => (
        <li key={s.nome} className={`glass relative isolate flex gap-3.5 overflow-hidden rounded-2xl p-3.5 transition-colors hover:border-white/40 md:p-4 ${s.arte ? 'group items-end pt-44 md:pt-48' : 'items-center'}`}>
          {s.arte ? (
            <img
              src={`/img/cards/${s.arte}.webp?v=3`}
              width={800}
              height={460}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-x-0 top-0 -z-10 h-48 w-full object-cover transition-transform duration-500 [mask-image:linear-gradient(#000_50%,transparent_92%)] group-hover:scale-105 md:h-52"
            />
          ) : (
            <span className="grid size-11 shrink-0 self-start place-items-center text-white">
              <Icon name={s.icon} className="size-5" />
            </span>
          )}
          <div className="min-w-0 flex-1">
            <h3 className="font-extrabold leading-snug text-white">{s.nome}</h3>
            <p className="mt-0.5 text-sm leading-snug text-cinza">{s.descricao}</p>
            {s.aPartir && (
              <p className="mt-1.5 text-sm text-texto">
                A partir de <strong className="text-lg font-extrabold text-white">{s.aPartir}</strong> <span className="inline-block text-cinza">{s.medida}</span>
              </p>
            )}
            {verPreco && <p className="mt-1 text-sm font-extrabold text-white">{brl(s.price)}</p>}
            <a
              href={waLink(msg(s.nome))}
              target="_blank"
              rel="noopener noreferrer"
              className="-mb-1.5 mt-0.5 inline-flex min-h-8 items-center gap-1.5 text-xs font-bold text-white hover:underline"
            >
              <Icon name="whats" className="size-3.5" /> {grupo.botaoWhats ?? 'Pedir no WhatsApp'}
              <span className="sr-only">: {s.nome} (abre em nova aba)</span>
            </a>
          </div>
          <AddToCart id={`s:${s.nome}`} nome={s.nome} tipo="Serviço" price={s.price} />
        </li>
      ))}
      {guia && (
        <li className={sobra}>
        <a href="/guia/" className="group flex h-full items-center gap-4 rounded-2xl border border-line p-4 transition-colors hover:border-white/40 md:p-5">
          <Icon name="palette" className="size-7 shrink-0 text-white" />
          <span className="flex-1">
            <span className="block font-extrabold text-white">{guiaChamada.titulo}</span>
            <span className="block text-sm text-texto">{guiaChamada.texto}</span>
          </span>
          <Icon name="arrow" className="size-5 shrink-0 text-white transition-transform group-hover:translate-x-1" />
        </a>
        </li>
      )}
    </ul>
  )
}

export function Services() {
  const [tab, setTab] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const grupo = servicos[tab]

  // os botões da capa abrem direto a aba certa
  useEffect(() => {
    const abrir = (e: Event) => {
      const i = servicos.findIndex((g) => g.id === (e as CustomEvent<string>).detail)
      if (i < 0) return
      setTab(i)
      const aba = tabs.current[i]
      if (aba?.parentElement) aba.parentElement.scrollLeft = aba.offsetLeft - 20
    }
    window.addEventListener('ebm:aba', abrir)
    return () => window.removeEventListener('ebm:aba', abrir)
  }, [])

  const onKey = (e: React.KeyboardEvent) => {
    const n = servicos.length
    const para = { ArrowRight: (tab + 1) % n, ArrowLeft: (tab - 1 + n) % n, Home: 0, End: n - 1 }[e.key]
    if (para === undefined) return
    e.preventDefault()
    setTab(para)
    tabs.current[para]?.focus()
  }

  return (
    <section id="servicos" aria-labelledby="servicos-title" className="section">
      <div className="container-x">
        <SectionHead rotulo="SERVIÇOS" titulo={servicosSecao.titulo} sub={mostrarPrecos ? servicosSecao.subtituloComPrecos : servicosSecao.subtitulo} id="servicos-title" />

        <div role="tablist" aria-label="Grupos de serviços" className="abas mb-6" onKeyDown={onKey}>
          {servicos.map((g, i) => (
            <button
              key={g.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`tab-${g.id}`}
              aria-selected={tab === i}
              aria-controls="painel-servicos"
              tabIndex={tab === i ? 0 : -1}
              onClick={() => setTab(i)}
              className="aba"
            >
              {g.titulo}
            </button>
          ))}
        </div>

        <div role="tabpanel" id="painel-servicos" aria-labelledby={`tab-${grupo.id}`}>
          {grupo.subtitulo && <p className="mb-5 max-w-xl text-texto">{grupo.subtitulo}</p>}
          <ListaServicos key={grupo.id} grupo={grupo} guia />
          {grupo.aviso && <p className="mt-5 max-w-xl text-sm text-cinza">{grupo.aviso}</p>}
        </div>
      </div>
    </section>
  )
}
