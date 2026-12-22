import { useEffect } from 'react'
import { VideoConnect } from '../components/Connect'
import { Icon } from '../components/Icon'
import { SectionHead } from '../components/SectionHead'
import { Title } from '../components/Title'
import { connect } from '../data/connect'
import { iniciarRevelacao } from '../lib/motion'
import { waLink } from '../lib/wa'
import { Casca, montar } from './Casca'

const Botao = ({ className = '' }: { className?: string }) => (
  <a href={waLink(connect.mensagem)} target="_blank" rel="noopener noreferrer" className={`btn btn-primary ${className}`}>
    <Icon name="chat" className="size-5" /> {connect.botao}
    <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
  </a>
)

function PaginaConnect() {
  useEffect(() => iniciarRevelacao(), [])
  return (
    <Casca largura="max-w-[76rem]">
      <div className="mb-10 grid items-end gap-6 md:mb-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="rotulo mb-3">{connect.nome} · {connect.rotulo}</p>
          <Title as="h1" text={connect.titulo} className="text-[clamp(2.3rem,8.5vw,4.75rem)]" />
        </div>
        <div>
          <p className="text-lg leading-relaxed text-texto">{connect.sub}</p>
          <Botao className="mt-5 w-full sm:w-auto" />
        </div>
      </div>

      <VideoConnect />

      <section aria-labelledby="recursos-title" className="pt-16 md:pt-24">
        <SectionHead titulo="TUDO QUE **JÁ VEM PRONTO**" id="recursos-title" />
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {connect.recursos.map((r) => (
            <li key={r.titulo} className="flex gap-4 border-t border-line pt-5">
              <Icon name={r.icon} className="mt-0.5 size-6 shrink-0 text-roxo-claro" />
              <div>
                <h3 className="text-lg font-extrabold text-white">{r.titulo}</h3>
                <p className="mt-1 leading-relaxed text-cinza">{r.texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="fig-title" className="mt-16 rounded-3xl bg-[#cfc3e6] p-6 text-[#17131f] md:mt-24 md:p-10">
        <h2 id="fig-title" className="text-2xl font-extrabold">O Sapo e o Cavalo falam o que todo mundo pensa</h2>
        <p className="mt-1 max-w-xl font-medium">Pacote de figurinhas que serve pra qualquer empresa. Dá pra pedir o da sua também.</p>
        <ul className="mt-6 grid grid-cols-4 gap-2 md:grid-cols-8">
          {connect.figurinhas.map(([n, t]) => (
            <li key={n}>
              <img src={`/img/connect/fig-${n}.webp`} width={210} height={240} alt={t} loading="lazy" className="w-full transition-transform hover:-rotate-3 hover:scale-105" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="passos-title" className="pt-16 md:pt-24">
        <SectionHead titulo="COMO **COMEÇA**" id="passos-title" />
        <ol className="grid gap-6 md:grid-cols-4">
          {connect.passos.map((s, i) => (
            <li key={s.titulo}>
              <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-roxo-botao font-extrabold text-white">{i + 1}</span>
              <h3 className="mt-4 text-lg font-extrabold text-white">{s.titulo}</h3>
              <p className="mt-1 leading-relaxed text-cinza">{s.texto}</p>
            </li>
          ))}
        </ol>
        <Botao className="mt-10 w-full sm:w-auto" />
      </section>
    </Casca>
  )
}

montar(<PaginaConnect />)
