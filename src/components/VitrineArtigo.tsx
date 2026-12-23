import { useState } from 'react'
import { capas, cores, estilos, formatos, slidesTexto, vitrine } from '../data/provador'
import { ajustar, textoSobre } from '../lib/cor'
import { waLink } from '../lib/wa'
import { Cores } from './Cores'
import { Icon } from './Icon'
import { Lightbox } from './Lightbox'
import { SectionHead } from './SectionHead'

type Estilo = (typeof estilos)[number]['id']

/** O mesmo artigo em quatro formatos e três propostas visuais. */
export function VitrineArtigo() {
  const [f, setF] = useState(1)
  const [est, setEst] = useState<Estilo>('impacto')
  const [slide, setSlide] = useState(0)
  const [versao, setVersao] = useState('slide')
  const [aberta, setAberta] = useState<number | null>(null)
  const formato = formatos[f]
  const abnt = formato.id === 'abnt'
  const estilo = estilos.find((x) => x.id === est)!
  const pecas = formato.pecas.map((titulo, i) => ({
    arquivo: abnt ? `abnt-${i + 1}` : `${formato.id === 'slide' ? versao : formato.id}-${est}-${i + 1}`, titulo, filtro: formato.nome, w: formato.w, h: formato.h, pasta: 'artigo',
  }))
  const foto = (i: number, className: string) => (
    <img src={`/img/artigo/${pecas[i].arquivo}.webp`} width={formato.w} height={formato.h} alt="" loading="lazy" decoding="async" className={className} />
  )
  const colunas = { abnt: 'grid-cols-2 lg:grid-cols-4', slide: '', folder: 'md:grid-cols-2', mapa: 'mx-auto max-w-4xl' }[formato.id]

  return (
    <section aria-labelledby="vitrine-title" className="pt-16 md:pt-24">
      <SectionHead titulo={vitrine.titulo} sub={vitrine.sub} id="vitrine-title" className="mb-7" />
      <div className="abas" role="group" aria-label="Formato">
        {formatos.map((x, i) => (
          <button key={x.id} type="button" aria-pressed={i === f} onClick={() => setF(i)} className="aba">{x.nome}</button>
        ))}
      </div>
      <div className="mt-5 flex min-h-11 flex-wrap items-center gap-x-6 gap-y-1">
        {abnt ? (
          <p className="text-texto">Aqui o visual não muda: a norma manda na fonte, na margem e no espaço.</p>
        ) : (
          <>
            <div className="flex gap-6" role="group" aria-label="Proposta visual">
              {estilos.map((x) => (
                <button key={x.id} type="button" aria-pressed={x.id === est} onClick={() => setEst(x.id)} className="min-h-11 border-b-2 border-transparent font-extrabold text-cinza transition-colors hover:text-white aria-pressed:border-roxo aria-pressed:text-white">{x.nome}</button>
              ))}
            </div>
            <p className="text-sm text-texto">{estilo.quando}</p>
          </>
        )}
      </div>

      <div key={formato.id + est + versao} className="surgir mt-5">
        {formato.id === 'slide' ? (
          <div className="grid gap-3 lg:grid-cols-[1fr_300px] lg:gap-6">
            <button type="button" onClick={() => setAberta(slide)} className="block w-full overflow-hidden rounded-xl" aria-label={`Ampliar: ${pecas[slide].titulo}`}>
              <img src={`/img/artigo/${pecas[slide].arquivo}-full.webp`} width={1600} height={900} alt="" decoding="async" loading="lazy" className="block w-full" />
            </button>
            <div className="flex flex-col gap-4 lg:justify-between">
            <div className="order-2 min-h-32 lg:order-1" aria-live="polite">
              <p className="text-sm font-extrabold text-roxo-claro">O que você fala neste slide</p>
              <p className="mt-1.5 leading-relaxed text-texto">“{slidesTexto.falas[slide]}”</p>
            </div>
            <ul className="order-1 grid grid-cols-4 gap-2 lg:order-2 lg:grid-cols-2">
              {pecas.map((x, i) => (
                <li key={x.arquivo}>
                  <button type="button" onClick={() => setSlide(i)} aria-pressed={i === slide} aria-label={`Slide ${i + 1}: ${x.titulo}`} className="block w-full overflow-hidden rounded-md opacity-75 outline-2 outline-offset-2 outline-transparent transition hover:opacity-100 aria-pressed:opacity-100 aria-pressed:outline-roxo">
                    {foto(i, 'block aspect-video w-full object-cover')}
                  </button>
                </li>
              ))}
            </ul>
            </div>
          </div>
        ) : (
          <ul className={`grid gap-3 md:gap-4 ${colunas}`}>
            {pecas.map((x, i) => (
              <li key={x.arquivo}>
                <button type="button" onClick={() => setAberta(i)} className="block w-full overflow-hidden rounded-lg" aria-label={`Ampliar: ${x.titulo}`}>{foto(i, 'block w-full')}</button>
                {pecas.length > 1 && <p className="mt-2 text-sm font-semibold text-cinza">{x.titulo}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>

      {formato.id === 'slide' && (
        <div className="mt-6 grid gap-5 rounded-2xl bg-card p-5 md:grid-cols-[1fr_auto] md:items-center md:gap-10 md:p-7">
          <div className="max-w-2xl">
            <h3 className="text-xl font-extrabold text-white">{slidesTexto.titulo}</h3>
            <p className="mt-2 leading-relaxed text-texto">{slidesTexto.porque} {slidesTexto.mais}</p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Quantidade de texto no slide">
            {slidesTexto.versoes.map((x) => (
              <button key={x.id} type="button" aria-pressed={x.id === versao} onClick={() => setVersao(x.id)} className="aba">{x.nome}</button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
        <a
          href={waLink(`Oi, Eduardo! Vi o seu artigo no site e quero ${abnt ? 'meu trabalho em ABNT' : `${formato.nome.toLowerCase()} no estilo ${estilo.nome}${formato.id === 'slide' && versao === 'texto' ? ', com mais texto' : ''}`}.\n\nTema: \nData da entrega: `)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary w-full shrink-0 md:w-auto"
        >
          <Icon name="chat" className="size-5" /> Quero o meu assim
          <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
        </a>
        <p className="max-w-xl text-sm text-cinza">{vitrine.aviso}</p>
      </div>
      {aberta !== null && <Lightbox items={pecas} index={aberta} onIndex={setAberta} onClose={() => setAberta(null)} />}
    </section>
  )
}

const tamanho = (t: string, largura: number, max: number) => {
  const palavra = Math.max(...t.split(/\s+/).map((x) => x.length), 1)
  return `${Math.min(max, 80 / (palavra * largura), Math.sqrt(2050 / (t.length * largura))).toFixed(2)}cqw`
}

function Capa({ estilo, tema, nome, cor }: { estilo: Estilo; tema: string; nome: string; cor: string }) {
  const base = '@container relative aspect-video w-full overflow-hidden rounded-xl'
  if (estilo === 'sobrio') {
    const c = ajustar(cor, '#ffffff', 4.6, -0.01)
    return (
      <div className={`${base} bg-white text-[#1c2b3a]`}>
        <span className="absolute inset-y-0 left-0 w-[11cqw]" style={{ background: c }} />
        <div className="absolute inset-y-0 left-[17cqw] right-[7cqw] flex flex-col justify-center">
          <p className="[overflow-wrap:anywhere]" style={{ font: "700 1em/1.1 'Poppins', sans-serif", letterSpacing: '-.02em', color: c, fontSize: tamanho(tema, 0.72, 8) }}>{tema}</p>
          <p className="mt-[4cqw] text-[2.7cqw] font-semibold">{nome}</p>
        </div>
      </div>
    )
  }
  if (estilo === 'editorial') {
    return (
      <div className={`${base} text-[#26211b]`} style={{ background: '#f4efe4' }}>
        <div className="absolute inset-[7cqw] flex flex-col justify-between border-t-2 border-current pt-[4cqw]">
          <p className="[overflow-wrap:anywhere]" style={{ font: "italic 700 1em/1 'Playfair', serif", letterSpacing: '-.02em', color: ajustar(cor, '#f4efe4', 4.2, -0.01), fontSize: tamanho(tema, 0.56, 10.5) }}>{tema}</p>
          <p className="text-[2.7cqw] font-bold">{nome}</p>
        </div>
      </div>
    )
  }
  return (
    <div className={`${base} text-white`} style={{ background: '#0c0c0e' }}>
      <span className="absolute inset-0 isolate">
        <img src="/img/provador-textura.webp" alt="" width={560} height={700} loading="lazy" className="absolute inset-0 size-full object-cover brightness-[1.7]" />
        <span className="absolute inset-0 mix-blend-multiply" style={{ background: cor }} />
        <span className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,12,.85)_25%,rgba(10,10,12,.3))]" />
      </span>
      <div className="absolute inset-[7cqw] flex flex-col justify-end">
        <p className="display [overflow-wrap:anywhere]" style={{ fontSize: tamanho(tema, 0.82, 10) }}>{tema}</p>
        <p className="mt-[3.5cqw] w-fit px-[2cqw] py-[.8cqw] text-[2.7cqw] font-extrabold" style={{ background: cor, color: textoSobre(cor) }}>{nome}</p>
      </div>
    </div>
  )
}

/** O estudante digita o tema e vê a capa pronta nas três propostas. */
export function CapasAoVivo() {
  const [texto, setTexto] = useState('')
  const [cor, setCor] = useState(cores[5].hex)
  const tema = texto.trim() || capas.exemplo
  return (
    <section aria-labelledby="capas-title" className="pt-16 md:pt-24">
      <SectionHead titulo={capas.titulo} sub={capas.sub} id="capas-title" className="mb-7" />
      <div className="mb-7 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
        <label>
          <span className="mb-2 block text-sm font-extrabold text-white">Tema do trabalho</span>
          <input value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={90} placeholder={capas.exemplo} autoComplete="off" className="h-13 w-full rounded-2xl border border-[#4a4b52] bg-card px-4 text-base font-bold text-white placeholder:font-medium placeholder:text-cinza focus:border-roxo" />
        </label>
        <Cores cor={cor} onCor={setCor} />
      </div>
      <ul className="grid gap-5 md:grid-cols-3">
        {estilos.map((x) => (
          <li key={x.id}>
            <Capa estilo={x.id} tema={tema} nome="Seu nome aqui" cor={cor} />
            <a
              href={waLink(`Oi, Eduardo! Quero meus slides no estilo ${x.nome}.\n\nTema: ${texto.trim()}\nCor: ${cores.find((c) => c.hex === cor)?.nome.toLowerCase() ?? cor}\nData da entrega: `)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-11 items-center gap-2 font-extrabold text-white hover:text-roxo-claro"
            >
              Quero no {x.nome} <Icon name="arrow" className="size-4" />
              <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
