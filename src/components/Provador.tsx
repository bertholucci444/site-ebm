import { useState, type CSSProperties } from 'react'
import { cores, letras, propostas, provador as p } from '../data/provador'
import { ajustar, pintarSite, textoSobre } from '../lib/cor'
import { waLink } from '../lib/wa'
import { Cores } from './Cores'
import { Icon } from './Icon'
import { SectionHead } from './SectionHead'

type Letra = (typeof letras)[number]
type Proposta = (typeof propostas)[number]['id']

const escrita = (l: Letra): CSSProperties => ({
  fontFamily: l.familia, fontWeight: l.peso, fontStyle: l.italico ? 'italic' : 'normal', fontSynthesis: 'style',
  textTransform: l.caixa ? 'uppercase' : 'none', lineHeight: l.linha, letterSpacing: l.id === 'mao' ? 0 : '-0.03em',
})

/** Maior tamanho (em % da largura da arte) em que o texto cabe na caixa L × A. */
function caber(texto: string, l: Letra, L: number, A: number, max: number) {
  const palavra = Math.max(...texto.split(/\s+/).map((x) => x.length), 1)
  return Math.min(max, L / (palavra * l.largura), Math.sqrt((L * A * 0.68) / (texto.length * l.largura * l.linha)))
}

function visual(proposta: Proposta, cor: string) {
  if (proposta === 'noite') return { fundo: '#0a0a0b', texto: '#ffffff', forte: ajustar(cor, '#0a0a0b', 5.5, 0.01) }
  if (proposta === 'cor') return { fundo: cor, texto: textoSobre(cor), forte: textoSobre(cor) }
  return { fundo: '#f3ede1', texto: '#1d1a16', forte: ajustar(cor, '#f3ede1', 4.2, -0.01) }
}

/** Fumaça tingida com a cor da marca. */
const Textura = ({ cor }: { cor: string }) => (
  <span className="absolute inset-0 isolate" aria-hidden="true">
    <img src="/img/provador-textura.webp" alt="" width={560} height={700} loading="lazy" className="absolute inset-0 size-full object-cover brightness-[1.7]" />
    <span className="absolute inset-0 mix-blend-multiply" style={{ background: cor }} />
    <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,11,.25)_20%,rgba(10,10,11,.88)_78%)]" />
  </span>
)

function Post({ nome, vende, cor, letra, proposta }: { nome: string; vende: string; cor: string; letra: Letra; proposta: Proposta }) {
  const v = visual(proposta, cor)
  const frase = `Hoje tem ${vende}.`
  const inicial = [...nome][0]
  const altura = proposta === 'papel' ? 58 : 74
  return (
    <div className="@container relative aspect-[4/5] w-full overflow-hidden rounded-xl" style={{ background: v.fundo, color: v.texto }}>
      {proposta === 'noite' && <Textura cor={cor} />}
      {proposta === 'cor' && (
        <span aria-hidden="true" className="absolute -right-[12cqw] -top-[20cqw] select-none text-[112cqw] opacity-[.14]" style={{ ...escrita(letra), lineHeight: 1 }}>{inicial}</span>
      )}
      {proposta === 'papel' && (
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 grid h-[36%] place-items-end overflow-hidden" style={{ background: cor, color: textoSobre(cor) }}>
          <span className="mr-[4cqw] text-[62cqw] opacity-25" style={{ ...escrita(letra), lineHeight: 0.8 }}>{inicial}</span>
        </span>
      )}
      <p className="absolute left-[8cqw] top-[8cqw] max-w-[84cqw] truncate pr-2 text-[5cqw]" style={{ ...escrita(letra), lineHeight: 1.4 }}>{nome}</p>
      <p
        className={`absolute inset-x-[8cqw] [overflow-wrap:anywhere] ${proposta === 'papel' ? 'top-[24cqw]' : 'bottom-[17cqw]'}`}
        style={{ ...escrita(letra), fontSize: `${caber(frase, letra, 82, altura, 23).toFixed(2)}cqw` }}
      >
        Hoje tem <span style={{ color: v.forte }}>{vende}.</span>
      </p>
      <p className="absolute inset-x-[8cqw] bottom-[8cqw] text-[3.9cqw] font-bold" style={{ color: proposta === 'papel' ? textoSobre(cor) : v.texto }}>Chama no WhatsApp e reserva o seu.</p>
    </div>
  )
}

function Cartao({ nome, cor, letra, proposta }: { nome: string; cor: string; letra: Letra; proposta: Proposta }) {
  const v = visual(proposta, cor)
  return (
    <div className="@container relative aspect-[9/5] w-full overflow-hidden rounded-lg" style={{ background: v.fundo, color: v.texto }}>
      {proposta === 'noite' && <Textura cor={cor} />}
      {proposta === 'papel' && <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[6cqw]" style={{ background: cor }} />}
      <p className="absolute inset-0 grid place-items-center px-[12cqw] text-center" style={{ ...escrita(letra), color: v.forte, fontSize: `${caber(nome, letra, 74, 34, 17).toFixed(2)}cqw` }}>{nome}</p>
    </div>
  )
}

/** A pessoa digita a marca e vê post, foto de perfil e cartão; a cor escolhida pinta o site inteiro. */
export function Provador() {
  const [nome, setNome] = useState('')
  const [vende, setVende] = useState('')
  const [cor, setCor] = useState(cores[0].hex)
  const [pintado, setPintado] = useState(false)
  const [letra, setLetra] = useState<Letra>(letras[0])
  const [proposta, setProposta] = useState<Proposta>('noite')

  const marca = nome.trim() || p.exemplo.nome
  const produto = vende.trim().replace(/[.!]+$/, '') || p.exemplo.vende
  const v = visual(proposta, cor)
  const nomeCor = cores.find((c) => c.hex === cor)?.nome.toLowerCase() ?? cor
  const mensagem = `Oi, Eduardo! Testei minha marca no site.\n\nMarca: ${nome.trim()}\nO que eu vendo: ${vende.trim()}\nCor: ${nomeCor}\nLetra: ${letra.nome}\nProposta: ${propostas.find((x) => x.id === proposta)!.nome}\n\nQuero ver como fica de verdade.`
  const campo = 'h-13 w-full rounded-2xl border border-[#4a4b52] bg-card px-4 text-base font-bold text-white placeholder:font-medium placeholder:text-cinza focus:border-white'
  const legenda = 'mb-2 block text-sm font-extrabold text-white'

  return (
    <section id="provador" aria-labelledby="provador-title" className="section">
      <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-8 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div className="min-w-0">
          <SectionHead rotulo={p.rotulo} titulo={p.titulo} sub={p.sub} id="provador-title" className="mb-7" />
          <div className="grid gap-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label>
                <span className={legenda}>Nome da marca</span>
                <input value={nome} onChange={(e) => setNome(e.target.value)} maxLength={24} placeholder={p.exemplo.nome} autoComplete="off" className={campo} />
              </label>
              <label>
                <span className={legenda}>O que você vende</span>
                <input value={vende} onChange={(e) => setVende(e.target.value)} maxLength={28} placeholder={p.exemplo.vende} autoComplete="off" className={campo} />
              </label>
            </div>
            <div>
              <span className={legenda}>Cor</span>
              <Cores cor={cor} onCor={(c) => { setCor(c); setPintado(true); pintarSite(c) }} />
              {pintado && (
                <p className="surgir mt-3 text-sm text-texto" role="status">
                  O site inteiro ficou na sua cor.{' '}
                  <button type="button" onClick={() => { setPintado(false); pintarSite(null) }} className="min-h-11 font-extrabold text-white underline underline-offset-4">Voltar pro roxo da EBM</button>
                </p>
              )}
            </div>
            <div>
              <span className={legenda}>Letra</span>
              <div className="flex flex-wrap gap-x-6 gap-y-1" role="group" aria-label="Letra">
                {letras.map((l) => (
                  <button key={l.id} type="button" aria-pressed={l.id === letra.id} onClick={() => setLetra(l)} className="aba" style={{ ...escrita(l), fontSize: '1rem', lineHeight: 1.2, letterSpacing: 0 }}>{l.nome}</button>
                ))}
              </div>
            </div>
            <div>
              <span className={legenda}>Proposta</span>
              <div className="flex flex-wrap gap-x-6 gap-y-1" role="group" aria-label="Proposta">
                {propostas.map((x) => (
                  <button key={x.id} type="button" aria-pressed={x.id === proposta} onClick={() => setProposta(x.id)} className="aba">{x.nome}</button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto w-full min-w-0 max-w-[560px]">
          <div className="grid grid-cols-[1.7fr_1fr] items-end gap-3 md:gap-4" role="img" aria-label={`Exemplo com a marca ${marca}: post escrito Hoje tem ${produto}, foto de perfil e cartão de visita`}>
            <Post nome={marca} vende={produto} cor={cor} letra={letra} proposta={proposta} />
            <div className="grid gap-3 md:gap-4">
              <div className="@container relative mx-auto grid aspect-square w-[82%] place-items-center overflow-hidden rounded-full" style={{ background: v.fundo }}>
                {proposta === 'noite' && <Textura cor={cor} />}
                <span className="relative text-[58cqw]" style={{ ...escrita(letra), lineHeight: 1, letterSpacing: 0, color: v.forte }}>{[...marca][0]}</span>
              </div>
              <Cartao nome={marca} cor={cor} letra={letra} proposta={proposta} />
            </div>
          </div>
          <a href={waLink(mensagem)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 w-full">
            <Icon name="whats" className="size-5" /> Quero minha marca assim
            <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
          </a>
          <p className="mt-4 text-sm text-cinza">{p.aviso}</p>
        </div>
      </div>
    </section>
  )
}
