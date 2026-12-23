import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { estilos, fontesGoogle, objetivos, pecas, tabelaCores, type Estilo, type Objetivo, type Peca } from '../data/guia'
import { servicos } from '../data/site'
import { waLink } from '../lib/wa'
import { useCart } from '../lib/cart'
import { Icon, Sparkle } from './Icon'
import { SectionHead } from './SectionHead'

/* contraste: escolhe texto claro ou escuro conforme o fundo */
const lum = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}
const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}
const onColor = (bg: string) => (contrast(bg, '#FFFFFF') >= contrast(bg, '#111111') ? '#FFFFFF' : '#111111')

const fontCss = (f: Estilo['titulo'] | Estilo['texto'], fallback: string): CSSProperties => ({
  fontFamily: `'${f.familia}', ${fallback}`,
  fontWeight: f.peso,
  ...('caixaAlta' in f && f.caixaAlta ? { textTransform: 'uppercase' as const } : {}),
  ...('italico' in f && f.italico ? { fontStyle: 'italic' } : {}),
})

function Choice<T extends { id: string; nome: string }>({ label, items, value, onChange }: { label: string; items: T[]; value: T; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-extrabold text-white">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {items.map((it) => {
          const on = it.id === value.id
          return (
            <button
              key={it.id}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(it)}
              className={`min-h-11 rounded-full border px-4 py-2 text-sm font-bold transition-all ${
                on ? 'border-roxo bg-roxo-botao text-white shadow-[0_0_24px_-6px_color-mix(in_srgb,var(--color-roxo)_80%,transparent)]' : 'border-[#4a4b52] bg-card text-white hover:border-roxo'
              }`}
            >
              {it.nome}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

/** Prévia de exemplo: desenha a peça no formato certo com as fontes e as cores escolhidas */
function Preview({ peca, obj, est }: { peca: Peca; obj: Objetivo; est: Estilo }) {
  const [fundo, principal, destaque, texto, apoio] = est.paleta.map((c) => c.hex)
  const tit = fontCss(est.titulo, 'serif')
  const txt = fontCss(est.texto, 'sans-serif')
  const titleColor = contrast(principal, fundo) >= 3 ? principal : texto
  const btnText = onColor(destaque)
  const wide = peca.ratio > 1.2
  const tall = peca.ratio < 0.7

  const deco = (
    <svg aria-hidden="true" viewBox="0 0 200 200" className="pointer-events-none absolute -right-[18%] -top-[14%] h-[70%] opacity-90" preserveAspectRatio="xMidYMid meet">
      <circle cx="100" cy="100" r="70" fill={apoio} />
      <ellipse cx="100" cy="100" rx="96" ry="30" transform="rotate(-20 100 100)" fill="none" stroke={destaque} strokeWidth="5" />
    </svg>
  )

  let body
  if (peca.id === 'logo') {
    body = (
      <div className="flex h-full flex-col items-center justify-center gap-[6%] p-[10%] text-center">
        <span className="grid aspect-square w-[38%] place-items-center rounded-full" style={{ background: principal, color: onColor(principal) }}>
          <span style={{ ...tit, fontSize: 'clamp(28px,7vw,64px)', lineHeight: 1 }}>L</span>
        </span>
        <span style={{ ...tit, color: titleColor, fontSize: 'clamp(18px,3.4vw,30px)', lineHeight: 1 }}>Loja Exemplo</span>
        <span style={{ ...txt, color: texto, opacity: 0.75, fontSize: 12, letterSpacing: '.2em' }}>DESDE 2026</span>
      </div>
    )
  } else if (peca.id === 'site') {
    body = (
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-1.5 px-3 py-2" style={{ background: apoio }}>
          {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full" style={{ background: fundo, opacity: 0.6 }} />)}
          <span className="ml-2 h-3 flex-1 rounded-full" style={{ background: fundo, opacity: 0.5 }} />
        </div>
        <div className="relative flex flex-1 items-center overflow-hidden px-[7%]">
          {deco}
          <div className="relative max-w-[62%]">
            <p style={{ ...tit, color: titleColor, fontSize: 'clamp(20px,3.6vw,34px)', lineHeight: 1 }}>{obj.exemploTitulo}</p>
            <p className="mt-2" style={{ ...txt, color: texto, fontSize: 13 }}>{obj.exemploTexto}</p>
            <span className="mt-3 inline-block rounded-full px-3 py-1.5" style={{ ...txt, background: destaque, color: btnText, fontSize: 12, fontWeight: 700 }}>Chamar no WhatsApp</span>
          </div>
        </div>
      </div>
    )
  } else {
    body = (
      <div className={`relative flex h-full flex-col overflow-hidden ${wide ? 'justify-center px-[7%]' : 'justify-end p-[9%]'} ${tall ? 'pb-[22%] pt-[22%] justify-center' : ''}`}>
        {deco}
        <p className="relative" style={{ ...txt, color: texto, opacity: 0.8, fontSize: 11, letterSpacing: '.2em' }}>LOJA EXEMPLO</p>
        <p className="relative mt-2" style={{ ...tit, color: titleColor, fontSize: wide ? 'clamp(22px,4vw,40px)' : 'clamp(26px,5.2vw,46px)', lineHeight: 0.95 }}>
          {obj.exemploTitulo}
        </p>
        {peca.id === 'slide' && (
          <ul className="relative mt-3 space-y-1" style={{ ...txt, color: texto, fontSize: 13 }}>
            {['Primeiro ponto', 'Segundo ponto', 'Terceiro ponto'].map((t) => (
              <li key={t} className="flex items-center gap-2"><span className="size-1.5 rounded-full" style={{ background: destaque }} />{t}</li>
            ))}
          </ul>
        )}
        {peca.id === 'cardapio' && (
          <div className="relative mt-3 space-y-1.5" style={{ ...txt, color: texto, fontSize: 13 }}>
            {['Clássico', 'Especial da casa', 'Combo'].map((t) => (
              <p key={t} className="flex justify-between gap-3 border-b pb-1" style={{ borderColor: apoio }}><span>{t}</span><span style={{ color: destaque === fundo ? principal : destaque }}>•••</span></p>
            ))}
          </div>
        )}
        {peca.id !== 'slide' && peca.id !== 'cardapio' && (
          <p className="relative mt-3" style={{ ...txt, color: texto, fontSize: 13 }}>{obj.exemploTexto}</p>
        )}
        <span className="relative mt-4 inline-block self-start rounded-full px-3.5 py-1.5" style={{ ...txt, background: destaque, color: btnText, fontSize: 12, fontWeight: 700 }}>
          {obj.id === 'vender' ? 'Quero o meu' : obj.id === 'evento' ? 'Confirmar presença' : 'Saiba mais'}
        </span>
        {peca.id === 'carrossel' && (
          <div className="absolute bottom-[4%] left-0 right-0 flex justify-center gap-1.5">
            {[0, 1, 2, 3].map((i) => <span key={i} className="size-1.5 rounded-full" style={{ background: texto, opacity: i === 0 ? 1 : 0.35 }} />)}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="flex h-[min(440px,62vw)] min-h-[260px] items-center justify-center rounded-3xl border border-line bg-ink/70 p-5 md:h-[440px]">
      <div
        className="relative h-full max-h-full max-w-full overflow-hidden rounded-xl shadow-[0_30px_80px_-30px_rgba(0,0,0,.8)] transition-[aspect-ratio] duration-500"
        style={{ aspectRatio: String(peca.ratio), background: fundo, width: peca.ratio >= 1 ? '100%' : 'auto' }}
        role="img"
        aria-label={`Prévia de exemplo: ${peca.nome} com estilo ${est.nome}`}
      >
        {body}
      </div>
    </div>
  )
}

export function Guide() {
  const [peca, setPeca] = useState(pecas[0])
  const [obj, setObj] = useState(objetivos[0])
  const [est, setEst] = useState(estilos[0])
  const [copied, setCopied] = useState<string | null>(null)
  const root = useRef<HTMLElement>(null)
  const { add } = useCart()

  // carrega as fontes do guia só quando a pessoa chega perto da seção
  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        if (document.querySelector('link[data-guia-fonts]')) return
        const l = document.createElement('link')
        l.rel = 'stylesheet'
        l.href = fontesGoogle
        l.dataset.guiaFonts = ''
        document.head.appendChild(l)
      },
      { rootMargin: '900px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const price = useMemo(() => servicos.flatMap((g) => g.itens).find((s) => s.nome === peca.servico)?.price ?? null, [peca])
  const resumo = `${peca.servico} · ${obj.nome} · estilo ${est.nome}`
  const mensagem = [
    'Oi, Eduardo! Montei uma ideia no guia do site:',
    '',
    `• Peça: ${peca.nome} (${peca.formato})`,
    `• Objetivo: ${obj.nome}`,
    `• Estilo: ${est.nome}`,
    `• Fontes: ${est.titulo.familia} + ${est.texto.familia}`,
    `• Cores: ${est.paleta.map((c) => c.hex).join(', ')}`,
    '',
    'Pode me passar o orçamento?',
  ].join('\n')

  const copy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex)
      setCopied(hex)
      setTimeout(() => setCopied(null), 1400)
    } catch {
      /* sem permissão de copiar: o código continua visível */
    }
  }

  return (
    <section ref={root} id="guia" aria-labelledby="guia-title" className="section">
      <div className="container-x">
        <SectionHead h1
          rotulo="GUIA"
          titulo="MONTE SUA ARTE ANTES DE **PEDIR**"
          sub="Escolha a peça, o objetivo e a cara da sua marca. O site mostra o formato certo, as fontes e as cores que combinam."
          id="guia-title"
        />

        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
          <div className="space-y-7">
            <Choice label="1. O que você precisa?" items={pecas} value={peca} onChange={setPeca} />
            <Choice label="2. Pra quê?" items={objetivos} value={obj} onChange={setObj} />
            <Choice label="3. Qual a cara da sua marca?" items={estilos} value={est} onChange={setEst} />
            <p className="text-sm text-cinza">
              <span className="font-bold text-texto">Combina com:</span> {est.combina}
            </p>
          </div>

          <div className="space-y-5 lg:sticky lg:top-24 lg:self-start" aria-live="polite">
            <Preview peca={peca} obj={obj} est={est} />
            <p className="-mt-2 text-center text-xs text-cinza">Prévia de exemplo. A arte final é feita sob medida pra sua loja.</p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="glass rounded-2xl p-5">
                <p className="rotulo !text-[0.68rem]">Formato</p>
                <p className="mt-2 font-bold text-white">{peca.formato}</p>
                <p className="mt-2 text-sm leading-relaxed text-cinza">{peca.dica}</p>
              </div>
              <div className="glass rounded-2xl p-5">
                <p className="rotulo !text-[0.68rem]">Fontes recomendadas</p>
                <p className="mt-2 text-2xl leading-none text-white" style={fontCss(est.titulo, 'serif')}>{est.titulo.familia}</p>
                <p className="mt-2 text-sm text-texto" style={fontCss(est.texto, 'sans-serif')}>{est.texto.familia} para os textos</p>
                <p className="mt-2 text-xs text-cinza">Grátis no Google Fonts</p>
              </div>
            </div>

            <div className="glass rounded-2xl p-5">
              <p className="rotulo !text-[0.68rem]">Paleta · toque pra copiar o código</p>
              <ul className="mt-3 grid grid-cols-5 gap-2">
                {est.paleta.map((c) => (
                  <li key={c.papel + c.hex}>
                    <button type="button" onClick={() => copy(c.hex)} className="group block w-full text-left" aria-label={`${c.papel}: ${c.hex}, copiar código`}>
                      <span className="block aspect-square w-full rounded-xl border border-white/15 transition-transform group-hover:scale-105" style={{ background: c.hex }} />
                      <span className="mt-1.5 block text-[0.7rem] font-bold text-white">{c.papel}</span>
                      <span className="block font-mono text-[0.68rem] text-cinza">{copied === c.hex ? 'copiado!' : c.hex}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex gap-2 text-sm leading-relaxed text-texto">
                <Sparkle className="mt-1.5 size-2.5 shrink-0 text-roxo-claro" />
                {obj.dica}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => add({ id: `g:${resumo}`, nome: resumo, tipo: 'Serviço', price })} className="btn btn-primary flex-1">
                <Icon name="cart" className="size-5" /> Adicionar ao carrinho
              </button>
              <a href={waLink(mensagem)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost flex-1">
                <Icon name="chat" className="size-5" /> Mandar essa ideia
                <span className="sr-only"> no WhatsApp (abre em nova aba)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Tabela de cores */}
        <div className="mt-20">
          <h3 className="display text-[clamp(1.8rem,5vw,2.8rem)]">
            O QUE CADA COR <span className="glow-text">COMUNICA</span>
          </h3>
          <p className="mt-3 max-w-xl text-cinza">Use como ponto de partida: a cor certa depende do seu público e do que você quer que ele sinta.</p>
          <div className="mt-8 overflow-hidden rounded-3xl border border-line">
            <div className="hidden grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)_minmax(0,1.6fr)] gap-4 bg-card px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-cinza md:grid">
              <span>Cor</span>
              <span>Passa a sensação de</span>
              <span>Funciona bem em</span>
            </div>
            <ul className="divide-y divide-line">
              {tabelaCores.map((c) => (
                <li key={c.nome} className="grid gap-1 bg-ink/40 px-5 py-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)_minmax(0,1.6fr)] md:items-center md:gap-4">
                  <span className="flex items-center gap-3">
                    <span className="size-9 shrink-0 rounded-lg border border-white/15" style={{ background: c.hex }} />
                    <span>
                      <span className="block font-extrabold text-white">{c.nome}</span>
                      <span className="block font-mono text-xs text-cinza">{c.hex}</span>
                    </span>
                  </span>
                  <span className="pl-12 text-texto md:pl-0">{c.sensacao}</span>
                  <span className="pl-12 text-sm text-cinza md:pl-0 md:text-base">{c.usar}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
