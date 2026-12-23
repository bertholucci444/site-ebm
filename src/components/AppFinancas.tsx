import { useEffect, useState } from 'react'
import { appFinancas, mostrarPrecos } from '../data/site'
import { bancoConfigurado, pareceLogado } from '../lib/conta'
import { brl, waLink } from '../lib/wa'
import { Icon } from './Icon'
import { SectionHead } from './SectionHead'
import { VideoDemo } from './VideoDemo'

const video = {
  nome: 'ebm-gastos',
  w: 720,
  h: 1578,
  rotulo: 'Vídeo mostrando o EBM Gastos em uso',
  roteiro:
    'O vídeo mostra: o cadastro em 1 minuto (salário, onde você gasta, contas com alarme e quanto quer guardar), o registro de um gasto digitando o valor e tocando na categoria, o botão Paguei das contas, o resumo do mês, as entradas e quanto sobrou, o histórico com filtros e os relatórios com dicas de economia. Valores ilustrativos.',
}

export function AppFinancas() {
  const [logado, setLogado] = useState(false)
  useEffect(() => setLogado(pareceLogado()), [])
  const verPreco = appFinancas.mostrarPreco || mostrarPrecos

  return (
    <section id="app" aria-labelledby="app-title" className="section">
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <SectionHead rotulo={appFinancas.rotulo} titulo={appFinancas.titulo} sub={appFinancas.subtitulo} id="app-title" />
          <VideoDemo {...video} className="mb-12 max-w-[260px] lg:hidden" />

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

          <div className="mt-8 rounded-3xl border border-roxo/50 bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-roxo)_22%,transparent),rgba(18,18,21,.9)_60%)] p-6 md:p-7" data-reveal>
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

        <VideoDemo {...video} className="hidden max-w-[300px] lg:block" />
      </div>
    </section>
  )
}
