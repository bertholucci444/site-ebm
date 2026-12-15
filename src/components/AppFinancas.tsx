import { useEffect, useState } from 'react'
import { appFinancas, mostrarPrecos } from '../data/site'
import { bancoConfigurado, pareceLogado } from '../lib/conta'
import { brl, waLink } from '../lib/wa'
import { Icon } from './Icon'
import { SectionHead } from './SectionHead'
import { OrbitLine } from './OrbitLine'

function Celular({ img, alt, className = '' }: { img: string; alt: string; className?: string }) {
  return (
    <div className={`rounded-[2.4rem] border border-[#3a3b42] bg-[#0d0d10] p-2 shadow-[0_40px_100px_-30px_rgba(166,60,255,.55)] ${className}`}>
      <img
        src={`img/app/${img}-300.webp`}
        srcSet={`img/app/${img}-300.webp 300w, img/app/${img}-600.webp 600w`}
        sizes="(min-width: 1024px) 260px, 44vw"
        width={390}
        height={844}
        loading="lazy"
        decoding="async"
        alt={alt}
        className="block w-full rounded-[1.9rem]"
      />
    </div>
  )
}

function Celulares({ className = '' }: { className?: string }) {
  return (
    <div className={`relative mx-auto w-full max-w-[540px] grid-cols-2 items-start gap-4 lg:gap-6 ${className}`} data-reveal>
      <Celular img="registrar" alt="Tela do EBM Gastos: teclado de valor e categorias coloridas pra registrar um gasto" className="-rotate-3" />
      <Celular img="historico" alt="Tela de histórico do EBM Gastos com os gastos do dia e o total do período" className="mt-14 rotate-3" />
      <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(circle,rgba(166,60,255,.28),transparent_65%)]" aria-hidden="true" />
    </div>
  )
}

export function AppFinancas() {
  const [logado, setLogado] = useState(false)
  useEffect(() => setLogado(pareceLogado()), [])
  const verPreco = appFinancas.mostrarPreco || mostrarPrecos

  return (
    <section id="app" aria-labelledby="app-title" className="section">
      <OrbitLine className="top-40 opacity-60" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <SectionHead rotulo={appFinancas.rotulo} titulo={appFinancas.titulo} sub={appFinancas.subtitulo} id="app-title" />
          <Celulares className="mb-12 grid max-w-[420px] px-4 lg:hidden" />

          <ul className="grid gap-3 sm:grid-cols-2" data-reveal>
            {appFinancas.recursos.map((r) => (
              <li key={r.titulo} className="glass flex gap-4 rounded-2xl p-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-ink/60 text-roxo-claro">
                  <Icon name={r.icon} className="size-5" />
                </span>
                <span>
                  <span className="block font-extrabold text-white">{r.titulo}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-cinza">{r.texto}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-3xl border border-roxo/50 bg-[linear-gradient(135deg,rgba(166,60,255,.22),rgba(18,18,21,.9)_60%)] p-6 md:p-7" data-reveal>
            <p className="display text-[clamp(2rem,6vw,2.8rem)] leading-[0.95]">
              {appFinancas.diasTeste} DIAS <span className="glow-text text-roxo-claro">GRÁTIS</span>
            </p>
            <p className="mt-2 text-texto">
              {verPreco ? (
                <>
                  Depois, <strong className="text-white">{brl(appFinancas.preco)} no Pix</strong>. Uma vez só, sem mensalidade: o app fica seu pra sempre.
                </>
              ) : (
                'Depois, um Pix único e o app fica seu pra sempre. Sem mensalidade.'
              )}
            </p>
            <ol className="mt-4 grid gap-2 text-sm text-cinza sm:grid-cols-3">
              {appFinancas.passos.map((p, i) => (
                <li key={p} className="flex gap-2">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-roxo-botao text-xs font-extrabold text-white">{i + 1}</span>
                  {p}
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {!bancoConfigurado ? (
                <a href={waLink(`Oi, Eduardo! Quero testar o ${appFinancas.nome}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <Icon name="chat" className="size-5" /> Quero testar: chamar no WhatsApp
                </a>
              ) : logado ? (
                <>
                  <a href="/app/" className="btn btn-primary">
                    {appFinancas.botaoAbrir} <Icon name="arrow" className="size-5" />
                  </a>
                  <a href="/conta/" className="btn btn-ghost">Minha conta</a>
                </>
              ) : (
                <>
                  <a href="/entrar/?cadastro=1&volta=/app/" className="btn btn-primary">
                    {appFinancas.botaoTeste} <Icon name="arrow" className="size-5" />
                  </a>
                  <a href="/entrar/?volta=/app/" className="btn btn-ghost">{appFinancas.botaoConta}</a>
                </>
              )}
            </div>
          </div>
        </div>

        <Celulares className="hidden lg:grid" />
      </div>
    </section>
  )
}
