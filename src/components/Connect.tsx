import { connect } from '../data/connect'
import { telasConnect } from '../data/telas'
import { waLink } from '../lib/wa'
import { Icon } from './Icon'
import { SectionHead } from './SectionHead'
import { Telas } from './Telas'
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
        <Telas fotos={telasConnect} className="mt-14" />
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href={waLink(connect.mensagem)} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <Icon name="whats" className="size-5" /> {connect.botao}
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
