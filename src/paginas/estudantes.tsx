import { useEffect } from 'react'
import { CartDrawer, CartFloat } from '../components/CartDrawer'
import { Icon } from '../components/Icon'
import { SectionHead } from '../components/SectionHead'
import { ListaServicos } from '../components/Services'
import { CapasAoVivo, VitrineArtigo } from '../components/VitrineArtigo'
import { Title } from '../components/Title'
import { estudantes as e } from '../data/areas'
import { servicos } from '../data/site'
import { CartProvider } from '../lib/cart'
import { iniciarRevelacao } from '../lib/motion'
import { waLink } from '../lib/wa'
import { Casca, montar } from './Casca'

const grupo = servicos.find((g) => g.id === 'academico')!

const Botao = ({ className = '' }: { className?: string }) => (
  <a href={waLink(e.mensagem)} target="_blank" rel="noopener noreferrer" className={`btn btn-primary ${className}`}>
    <Icon name="chat" className="size-5" /> {e.botao}
    <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
  </a>
)

/** Antes e depois de uma página formatada (desenho, não é trabalho de ninguém). */
function AntesDepois() {
  const linhas = [96, 88, 100, 70, 93, 84, 98, 60]
  return (
    <div className="relative mx-auto flex w-full max-w-[430px] items-center justify-center pb-6" role="img" aria-label="Comparação: a mesma página bagunçada e depois formatada nas normas">
      <div className="w-[52%] -rotate-6 rounded-md bg-[#d9d6cf] p-5 pb-8 text-[#4a4844] shadow-2xl">
        <p className="font-serif text-[0.7rem] underline">trabalho final AGORA VAI</p>
        <div className="mt-3 space-y-2">
          {linhas.map((l, i) => (
            <i key={i} className="block h-1.5 rounded-full bg-[#a19d95]" style={{ width: `${l - (i % 3) * 22}%`, marginLeft: `${(i * 7) % 18}%`, height: i % 4 === 1 ? 10 : 6 }} />
          ))}
        </div>
        <b className="mt-4 inline-block rounded bg-[#4a4844] px-2 py-0.5 text-[0.65rem] text-white">ANTES</b>
      </div>
      <div className="relative -ml-[10%] mt-10 w-[58%] rotate-3 rounded-md bg-white p-6 pb-8 text-[#16161a] shadow-[0_30px_80px_-20px_color-mix(in_srgb,var(--color-roxo)_80%,transparent)]">
        <p className="text-center text-[0.72rem] font-extrabold tracking-wide">1 INTRODUÇÃO</p>
        <div className="mt-4 space-y-2.5">
          {linhas.map((l, i) => (
            <i key={i} className="block h-1.5 rounded-full bg-[#c9c9d2]" style={{ width: i === 0 || i === 4 ? '86%' : i === 3 || i === 7 ? `${l}%` : '100%', marginLeft: i === 0 || i === 4 ? '14%' : 0 }} />
          ))}
        </div>
        <p className="mt-3 text-right text-[0.6rem] text-[#6b6b76]">(SOBRENOME, 2026, p. 12)</p>
        <b className="mt-3 inline-block rounded bg-roxo-botao px-2 py-0.5 text-[0.65rem] text-white">DEPOIS</b>
      </div>
    </div>
  )
}

function PaginaEstudantes() {
  useEffect(() => iniciarRevelacao(), [])
  return (
    <CartProvider>
      <Casca largura="max-w-[76rem]">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="rotulo mb-3">{e.rotulo}</p>
            <Title as="h1" text={e.titulo} className="text-[clamp(2.4rem,9.4vw,4.9rem)]" />
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-texto">{e.sub}</p>
            <Botao className="mt-6 w-full sm:w-auto" />
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-texto">
              {e.garantias.map((g) => (
                <li key={g} className="flex items-center gap-1.5">
                  <Icon name="check" className="size-4 text-roxo-claro" /> {g}
                </li>
              ))}
            </ul>
          </div>
          <AntesDepois />
        </div>

        <VitrineArtigo />
        <CapasAoVivo />

        <section aria-labelledby="lista-title" className="pt-16 md:pt-24">
          <SectionHead titulo="ESCOLHA O QUE **VOCÊ PRECISA**" sub="Toque no + pra juntar mais de um, ou peça direto no WhatsApp." id="lista-title" />
          <ListaServicos grupo={grupo} />
          <p className="mt-5 max-w-xl text-sm text-cinza">{grupo.aviso}</p>
        </section>

        <section aria-labelledby="passos-title" className="pt-16 md:pt-24">
          <SectionHead titulo="COMO **FUNCIONA**" id="passos-title" />
          <ol className="grid gap-6 md:grid-cols-4">
            {e.passos.map((s, i) => (
              <li key={s.titulo} className="flex gap-4 md:block">
                <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-roxo-botao font-extrabold text-white">{i + 1}</span>
                <div className="md:mt-4">
                  <h3 className="text-lg font-extrabold text-white">{s.titulo}</h3>
                  <p className="mt-1 leading-relaxed text-cinza">{s.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="duvidas-title" className="grid gap-2 pt-16 md:pt-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHead titulo="ANTES DE **CHAMAR**" id="duvidas-title" className="mb-6" />
          <div>
            <dl className="divide-y divide-line border-y border-line">
              {e.duvidas.map((d) => (
                <div key={d.p} className="py-5">
                  <dt className="text-lg font-extrabold text-white">{d.p}</dt>
                  <dd className="mt-1.5 leading-relaxed text-cinza">{d.r}</dd>
                </div>
              ))}
            </dl>
            <Botao className="mt-8 w-full sm:w-auto" />
          </div>
        </section>
      </Casca>
      <CartFloat />
      <CartDrawer />
    </CartProvider>
  )
}

montar(<PaginaEstudantes />)
