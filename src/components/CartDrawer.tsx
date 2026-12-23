import { useEffect, useRef, useState } from 'react'
import { carrinho, mostrarPrecos, regraPagamento } from '../data/site'
import { cartLink, cartTotal, useCart } from '../lib/cart'
import { lockScroll } from '../lib/motion'
import { brl } from '../lib/wa'
import { Icon, Sparkle } from './Icon'

/** Gaveta do carrinho: lista o pedido e manda tudo pro WhatsApp com a mensagem pronta. */
export function CartDrawer() {
  const { items, count, open, setOpen, setQtd, remove, clear } = useCart()
  const [nome, setNome] = useState('')
  const [obs, setObs] = useState('')
  const [sent, setSent] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    lockScroll(true)
    setSent(false)
    requestAnimationFrame(() => closeBtn.current?.focus())
    return () => {
      lockScroll(false)
      opener?.focus?.()
    }
  }, [open])

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') setOpen(false)
    if (e.key === 'Tab' && panel.current) {
      const f = [...panel.current.querySelectorAll<HTMLElement>('button, a[href], input, textarea')].filter((el) => !el.hasAttribute('disabled'))
      const i = f.indexOf(document.activeElement as HTMLElement)
      if (e.shiftKey && i <= 0) {
        e.preventDefault()
        f[f.length - 1]?.focus()
      } else if (!e.shiftKey && i === f.length - 1) {
        e.preventDefault()
        f[0]?.focus()
      }
    }
  }

  const total = cartTotal(items)
  const temConsulta = items.some((i) => i.price === null)

  return (
    <div className={`fixed inset-0 z-[76] ${open ? 'visible' : 'invisible'}`} aria-hidden={!open}>
      <div className={`absolute inset-0 bg-ink/70 backdrop-blur-sm transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} onClick={() => setOpen(false)} />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="carrinho-titulo"
        onKeyDown={onKey}
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-line bg-card shadow-[0_0_80px_rgba(0,0,0,.6)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 pt-[max(1rem,env(safe-area-inset-top))]">
          <h2 id="carrinho-titulo" className="display text-[1.8rem]">
            {carrinho.titulo}
            {count > 0 && <span className="ml-2 align-middle font-sans text-sm normal-case not-italic tracking-normal text-cinza">({count} {count === 1 ? 'item' : 'itens'})</span>}
          </h2>
          <button ref={closeBtn} type="button" onClick={() => setOpen(false)} className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-white hover:border-roxo" aria-label="Fechar carrinho">
            <Icon name="close" className="size-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5" data-lenis-prevent>
          {items.length === 0 ? (
            <div className="grid h-full place-items-center text-center">
              <div>
                <span className="mx-auto grid size-16 place-items-center rounded-full border border-line text-roxo-claro">
                  <Icon name="cart" className="size-7" />
                </span>
                <p className="mx-auto mt-5 max-w-xs text-cinza">{carrinho.vazio}</p>
                <a href="#servicos" onClick={() => setOpen(false)} className="btn btn-ghost mt-6">
                  Ver serviços
                </a>
              </div>
            </div>
          ) : (
            <>
              <ul className="space-y-3">
                {items.map((i) => (
                  <li key={i.id} className="rounded-2xl border border-line bg-ink/50 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-roxo-claro">{i.tipo}</p>
                        <p className="mt-0.5 font-bold leading-snug text-white">{i.nome}</p>
                        {mostrarPrecos && <p className="mt-1 text-sm text-cinza">{brl(i.price)}{i.price !== null && ' cada'}</p>}
                      </div>
                      <button type="button" onClick={() => remove(i.id)} className="grid size-10 shrink-0 place-items-center rounded-full text-cinza hover:bg-line hover:text-white" aria-label={`Remover ${i.nome}`}>
                        <Icon name="trash" className="size-[18px]" />
                      </button>
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1 rounded-full border border-line p-1" role="group" aria-label={`Quantidade de ${i.nome}`}>
                      <button type="button" onClick={() => setQtd(i.id, i.qtd - 1)} className="grid size-9 place-items-center rounded-full text-white hover:bg-line" aria-label="Diminuir">
                        <Icon name="minus" className="size-4" />
                      </button>
                      <span className="w-8 text-center font-extrabold tabular-nums text-white" aria-live="polite">{i.qtd}</span>
                      <button type="button" onClick={() => setQtd(i.id, i.qtd + 1)} className="grid size-9 place-items-center rounded-full text-white hover:bg-line" aria-label="Aumentar">
                        <Icon name="plus" className="size-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="cart-nome" className="mb-1.5 block text-sm font-bold text-white">
                    Seu nome <span className="font-normal text-cinza">(opcional)</span>
                  </label>
                  <input id="cart-nome" value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="name" maxLength={80} className="w-full rounded-xl border border-line bg-ink px-4 py-3 text-base text-white placeholder:text-cinza/70 focus:border-roxo focus:outline-none" placeholder="Como posso te chamar?" />
                </div>
                <div>
                  <label htmlFor="cart-obs" className="mb-1.5 block text-sm font-bold text-white">
                    Sua loja e a ideia <span className="font-normal text-cinza">(opcional)</span>
                  </label>
                  <textarea id="cart-obs" value={obs} onChange={(e) => setObs(e.target.value)} rows={3} maxLength={500} className="w-full resize-none rounded-xl border border-line bg-ink px-4 py-3 text-base text-white placeholder:text-cinza/70 focus:border-roxo focus:outline-none" placeholder="Ex.: hamburgueria, quero divulgar a promoção de sexta" />
                </div>
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <footer className="border-t border-line px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            {mostrarPrecos && (
              <p className="mb-3 flex items-baseline justify-between text-white">
                <span className="text-sm text-cinza">Total estimado</span>
                <span className="display text-2xl">
                  R$ {total}
                  {temConsulta && <span className="ml-1 font-sans text-xs not-italic text-cinza">+ sob consulta</span>}
                </span>
              </p>
            )}
            <p className="mb-4 flex gap-2.5 rounded-xl border border-roxo/40 bg-roxo/10 p-3 text-sm leading-snug text-texto">
              <Sparkle className="mt-1 size-3 shrink-0 text-roxo-claro" />
              {regraPagamento}
            </p>
            <a href={cartLink(items, nome, obs)} target="_blank" rel="noopener noreferrer" onClick={() => setSent(true)} className="btn btn-primary w-full !min-h-14 text-base">
              <Icon name="chat" className="size-5" /> {carrinho.botaoFinalizar}
              <span className="sr-only"> (abre em nova aba com a mensagem pronta)</span>
            </a>
            <p className="mt-3 text-center text-xs text-cinza" aria-live="polite">
              {sent ? 'Abrimos o WhatsApp com seu pedido. É só tocar em enviar por lá.' : 'Abre o WhatsApp com seu pedido já escrito.'}
            </p>
            <button type="button" onClick={clear} className="mx-auto mt-2 block rounded-full px-3 py-2 text-xs font-bold text-cinza underline-offset-4 hover:text-white hover:underline">
              Limpar carrinho
            </button>
          </footer>
        )}
      </div>
    </div>
  )
}

/** Botão flutuante do carrinho + aviso de "adicionado". */
export function CartFloat() {
  const { count, setOpen, lastAdded } = useCart()
  const [toast, setToast] = useState<string | null>(null)
  const [bump, setBump] = useState(false)
  useEffect(() => {
    if (!lastAdded) return
    setToast(lastAdded.nome)
    setBump(true)
    const a = setTimeout(() => setBump(false), 400)
    const b = setTimeout(() => setToast(null), 2600)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [lastAdded])

  const show = count > 0
  return (
    <>
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-[calc(max(1.25rem,env(safe-area-inset-bottom))+5.5rem)] z-50 flex justify-center px-5">
        {toast && (
          <p className="rounded-full border border-roxo/60 bg-card/95 px-4 py-2.5 text-sm font-bold text-white shadow-[0_0_30px_-6px_color-mix(in_srgb,var(--color-roxo)_80%,transparent)] backdrop-blur">
            <Icon name="check" className="mr-1.5 inline size-4 text-roxo-claro" />
            {toast} no carrinho
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        tabIndex={show ? 0 : -1}
        aria-hidden={!show}
        aria-label={`Abrir carrinho, ${count} ${count === 1 ? 'item' : 'itens'}`}
        className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-5 z-50 inline-flex h-16 items-center gap-3 rounded-full border border-roxo-claro/50 bg-card/95 pl-5 pr-6 font-extrabold text-white shadow-[0_0_24px_color-mix(in_srgb,var(--color-roxo)_45%,transparent)] backdrop-blur transition-all duration-500 ease-out hover:border-roxo-claro ${
          show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
        } ${bump ? 'scale-110' : 'scale-100'}`}
      >
        <span className="relative">
          <Icon name="cart" className="size-6" />
          <span className="absolute -right-2.5 -top-2.5 grid min-w-5 place-items-center rounded-full bg-roxo-botao px-1 text-[0.7rem] leading-5">{count}</span>
        </span>
        Ver pedido
      </button>
    </>
  )
}
