import { useEffect, useRef, useState } from 'react'
import { appFinancas, mostrarPrecos } from '../data/site'
import { bancoConfigurado, pareceLogado } from '../lib/conta'
import { brl, waLink } from '../lib/wa'
import { Icon } from './Icon'
import { SectionHead } from './SectionHead'
import { prefersReducedMotion } from '../lib/device'

/** Vídeo do app dentro de um celular: toca sozinho (sem som) quando aparece e pausa quando sai da tela. */
function Celulares({ className = '' }: { className?: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const [tocando, setTocando] = useState(false)
  const [acabou, setAcabou] = useState(false)
  const pausadoPelaPessoa = useRef(false)

  useEffect(() => {
    const v = video.current
    if (!v || prefersReducedMotion()) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !pausadoPelaPessoa.current) v.play().catch(() => {})
        else if (!e.isIntersecting) v.pause()
      },
      { threshold: 0.35 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const alternar = () => {
    const v = video.current
    if (!v) return
    if (v.paused) {
      pausadoPelaPessoa.current = false
      if (acabou) v.currentTime = 0
      v.play().catch(() => {})
    } else {
      pausadoPelaPessoa.current = true
      v.pause()
    }
  }

  return (
    <figure className={`relative mx-auto w-full max-w-[300px] ${className}`} data-reveal>
      <div className="relative rounded-[2.6rem] border border-[#3a3b42] bg-[#0d0d10] p-2 shadow-[0_40px_100px_-30px_rgba(166,60,255,.6)]">
        <video
          ref={video}
          className="block aspect-[720/1578] w-full rounded-[2.1rem] bg-ink"
          src="/video/ebm-gastos.mp4"
          poster="/video/ebm-gastos-capa.webp"
          muted
          playsInline
          preload="none"
          width={720}
          height={1578}
          aria-label="Vídeo mostrando o EBM Gastos em uso: cadastro, registro de gastos, contas com alarme, entradas, histórico e relatórios"
          aria-describedby="app-video-roteiro"
          onPlay={() => {
            setTocando(true)
            setAcabou(false)
          }}
          onPause={() => setTocando(false)}
          onEnded={() => {
            setTocando(false)
            setAcabou(true)
          }}
        />
        <button
          type="button"
          onClick={alternar}
          className="absolute bottom-5 right-5 grid size-12 place-items-center rounded-full border border-white/20 bg-ink/80 text-white backdrop-blur transition-colors hover:border-roxo"
          aria-label={tocando ? 'Pausar vídeo' : acabou ? 'Assistir de novo' : 'Assistir vídeo'}
        >
          <Icon name={tocando ? 'pause' : acabou ? 'replay' : 'tocar'} className="size-5" />
        </button>
      </div>
      <figcaption id="app-video-roteiro" className="sr-only">
        O vídeo mostra: o cadastro em 1 minuto (salário, onde você gasta, contas com alarme e quanto quer guardar), o registro de um gasto
        digitando o valor e tocando na categoria, o botão Paguei das contas, o resumo do mês, as entradas e quanto sobrou, o histórico com
        filtros e os relatórios com dicas de economia. Valores ilustrativos.
      </figcaption>
      <p className="mt-3 text-center text-xs text-cinza" aria-hidden="true">Valores ilustrativos</p>
      <div className="pointer-events-none absolute -inset-12 -z-10 rounded-full bg-[radial-gradient(circle,rgba(166,60,255,.3),transparent_65%)]" aria-hidden="true" />
    </figure>
  )
}

export function AppFinancas() {
  const [logado, setLogado] = useState(false)
  useEffect(() => setLogado(pareceLogado()), [])
  const verPreco = appFinancas.mostrarPreco || mostrarPrecos

  return (
    <section id="app" aria-labelledby="app-title" className="section bg-card/40">
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <SectionHead rotulo={appFinancas.rotulo} titulo={appFinancas.titulo} sub={appFinancas.subtitulo} id="app-title" />
          <Celulares className="mb-12 max-w-[260px] lg:hidden" />

          <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {appFinancas.recursos.map((r) => (
              <li key={r.titulo} className="flex gap-3.5">
                <Icon name={r.icon} className="mt-0.5 size-5 shrink-0 text-roxo-claro" />
                <div>
                  <h3 className="font-extrabold text-white">{r.titulo}</h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-cinza">{r.texto}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-3xl border border-roxo/50 bg-[linear-gradient(135deg,rgba(166,60,255,.22),rgba(18,18,21,.9)_60%)] p-6 md:p-7" data-reveal>
            <p className="display text-[clamp(2rem,6vw,2.8rem)] leading-[0.95]">
              {appFinancas.diasTeste} DIAS <span className="destaque">GRÁTIS</span>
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
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {!bancoConfigurado ? (
                <a href={waLink(`Oi, Eduardo! Quero testar o ${appFinancas.nome}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <Icon name="chat" className="size-5" /> Quero testar o app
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

        <Celulares className="hidden lg:block" />
      </div>
    </section>
  )
}
