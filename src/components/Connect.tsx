import { connect } from '../data/connect'
import { waLink } from '../lib/wa'
import { Icon } from './Icon'
import { SectionHead } from './SectionHead'
import { VideoDemo } from './VideoDemo'

/** Vídeo do EBM Connect: deitado no computador, em pé (tela de celular) no celular. */
export function VideoConnect() {
  const base = { rotulo: 'Vídeo mostrando o EBM Connect em uso', roteiro: connect.roteiro }
  return (
    <>
      <VideoDemo {...base} nome="ebm-connect" w={1920} h={1080} className="hidden md:block" />
      <VideoDemo {...base} nome="ebm-connect-celular" w={800} h={1754} className="max-w-[290px] md:hidden" />
    </>
  )
}

export function Connect() {
  return (
    <section id="sistemas" aria-labelledby="connect-title" className="section bg-card/40">
      <div className="container-x">
        <SectionHead rotulo={connect.rotulo} titulo={connect.titulo} sub={connect.sub} id="connect-title" />
        <VideoConnect />
        <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {connect.resumo.map((r) => (
            <li key={r.titulo} className="flex gap-3.5 lg:block">
              <Icon name={r.icon} className="mt-0.5 size-6 shrink-0 text-roxo-claro" />
              <div className="lg:mt-3">
                <h3 className="font-extrabold text-white">{r.titulo}</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-cinza">{r.texto}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href={waLink(connect.mensagem)} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <Icon name="chat" className="size-5" /> {connect.botao}
            <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
          </a>
          <a href="/connect/" className="btn btn-ghost">
            Ver tudo que ele faz <Icon name="arrow" className="size-5" />
          </a>
        </div>
      </div>
    </section>
  )
}
