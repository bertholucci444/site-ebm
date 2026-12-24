import { useEffect, useRef, useState } from 'react'
import { menu, hero } from '../data/site'
import { lockScroll, scrollToHash } from '../lib/motion'
import { waLink } from '../lib/wa'
import { Icon } from './Icon'
import { prefersReducedMotion } from '../lib/device'
import { useCart } from '../lib/cart'
import { bancoConfigurado, pareceLogado } from '../lib/conta'

export function Nav() {
  const [open, setOpen] = useState(false)
  const cart = useCart()
  const [scrolled, setScrolled] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const faixa = useRef<HTMLUListElement>(null)
  const [ativo, setAtivo] = useState('')
  const [logado, setLogado] = useState(false)
  useEffect(() => setLogado(pareceLogado()), [])
  const linkConta = logado ? { href: '/conta/', label: 'Minha conta' } : { href: '/entrar/', label: 'Entrar' }
  const ativoRef = useRef('')

  // marca na faixa de atalhos a área que está na tela
  useEffect(() => {
    const secoes = menu.filter((m) => m.href.startsWith('#')).map((m) => document.querySelector<HTMLElement>(m.href)).filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setAtivo(`#${e.target.id}`)
          else if (e.target.id && `#${e.target.id}` === ativoRef.current && e.boundingClientRect.top > 0) setAtivo('')
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    secoes.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    ativoRef.current = ativo
    const ul = faixa.current
    const el = ul?.querySelector<HTMLElement>(`[data-href="${ativo}"]`)
    if (ul && el) ul.scrollTo({ left: el.offsetLeft - ul.clientWidth / 2 + el.offsetWidth / 2, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }, [ativo])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    lockScroll(open)
    if (!open) return
    panel.current?.querySelector<HTMLElement>('a')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btn.current?.focus()
      }
      if (e.key === 'Tab' && panel.current) {
        const f = [btn.current!, ...panel.current.querySelectorAll<HTMLElement>('a')]
        const i = f.indexOf(document.activeElement as HTMLElement)
        if (e.shiftKey && i <= 0) {
          e.preventDefault()
          f[f.length - 1].focus()
        } else if (!e.shiftKey && i === f.length - 1) {
          e.preventDefault()
          f[0].focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (href: string) => (e: React.MouseEvent) => {
    if (!href.startsWith('#')) return // outra página: segue o link normal
    e.preventDefault()
    setOpen(false)
    requestAnimationFrame(() => scrollToHash(href))
  }

  return (
    <>
      <a href="#conteudo" onClick={go('#conteudo')} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink focus:font-bold">
        Pular para o conteúdo
      </a>
      <header
        id="barra-topo"
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 border-b ${
          scrolled || open ? 'bg-ink/75 backdrop-blur-xl border-line/70' : 'bg-transparent border-transparent'
        }`}
      >
        <nav aria-label="Principal" className="container-x flex h-16 md:h-[72px] items-center justify-between px-5 md:px-8">
          <a href="#topo" onClick={go('#topo')} className="relative z-10 flex items-center" aria-label="EBM Studio, voltar ao início">
            <img src="/img/ebm-assinatura-220.webp?v=2" srcSet="/img/ebm-assinatura-220.webp?v=2 1x, /img/ebm-assinatura-440.webp?v=2 2x" width={150} height={50} alt="EBM Studio" className="h-9 md:h-10 w-auto" />
          </a>
          <ul className="hidden lg:flex items-center gap-1">
            {menu.map((m) => (
              <li key={m.href}>
                <a href={m.href} onClick={go(m.href)} aria-current={ativo === m.href ? 'location' : undefined} className={`px-3.5 py-2 text-sm font-semibold hover:text-white transition-colors ${ativo === m.href ? 'text-white' : 'text-texto/85'}`}>
                  {m.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            {bancoConfigurado && <a
              href={linkConta.href}
              className="relative z-10 flex h-11 items-center gap-2 px-2 text-sm font-bold text-white transition-opacity hover:opacity-70"
              aria-label={linkConta.label}
              title={linkConta.label}
            >
              <Icon name="profile" className="size-5" />
              <span className="hidden xl:inline">{linkConta.label}</span>
            </a>}
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                cart.setOpen(true)
              }}
              className="relative z-10 grid size-11 place-items-center text-white transition-opacity hover:opacity-70"
              aria-label={`Carrinho, ${cart.count} ${cart.count === 1 ? 'item' : 'itens'}`}
            >
              <Icon name="cart" className="size-5" />
              {cart.count > 0 && (
                <span aria-hidden="true" className="absolute right-0 top-0 grid min-w-5 place-items-center rounded-full bg-roxo-botao px-1 text-[0.68rem] font-extrabold leading-5 text-white">
                  {cart.count}
                </span>
              )}
            </button>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="relative z-10 inline-flex min-h-11 min-w-11 items-center justify-center gap-2.5 px-2 text-[0.95rem] font-extrabold text-white transition-opacity hover:opacity-70">
              <Icon name="whats" className="size-6 text-[#25d366]" /> <span className="max-sm:sr-only">Orçamento</span>
              <span className="sr-only"> no WhatsApp (abre em nova aba)</span>
            </a>
            <button
              ref={btn}
              type="button"
              className="lg:hidden relative z-10 grid size-11 place-items-center text-white"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <Icon name={open ? 'close' : 'menuBars'} className="size-5" />
            </button>
          </div>
        </nav>
        <nav aria-label="Atalhos das áreas do site" className="lg:hidden">
          <ul ref={faixa} className="flex gap-1 overflow-x-auto px-3.5 pb-2.5 min-[400px]:gap-1.5 md:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {menu.map((m) => (
              <li key={m.href} className="shrink-0">
                <a
                  href={m.href}
                  data-href={m.href}
                  onClick={go(m.href)}
                  aria-current={ativo === m.href ? 'location' : undefined}
                  className={`block border-b-2 px-[0.55rem] py-1.5 text-[0.82rem] min-[400px]:px-3 min-[400px]:text-[0.88rem] font-bold transition-colors ${
                    ativo === m.href ? 'border-roxo text-white' : 'border-transparent text-texto hover:text-white'
                  }`}
                >
                  {m.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <div
        id="menu-mobile"
        ref={panel}
        className={`lg:hidden fixed inset-0 z-40 bg-ink/95 backdrop-blur-xl transition-[opacity,visibility] duration-400 ${open ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        aria-hidden={!open}
      >
        <ul className="flex h-full flex-col justify-center gap-1 px-7">
          {menu.map((m, i) => (
            <li key={m.href} style={{ transitionDelay: open ? `${80 + i * 45}ms` : '0ms' }} className={`transition-all duration-500 ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
              <a href={m.href} onClick={go(m.href)} tabIndex={open ? 0 : -1} className="display block py-2 text-[2.6rem] hover:text-white">
                {m.label}
              </a>
            </li>
          ))}
          {bancoConfigurado && <li style={{ transitionDelay: open ? `${80 + menu.length * 45}ms` : '0ms' }} className={`transition-all duration-500 ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
            <a href={linkConta.href} tabIndex={open ? 0 : -1} className="display block py-2 text-[2.6rem] text-white hover:text-white">
              {linkConta.label}
            </a>
          </li>}
          <li className="mt-8">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="btn btn-primary w-full">
              <Icon name="whats" className="size-5" /> {hero.botaoPrincipal}
            </a>
          </li>
        </ul>
      </div>
    </>
  )
}
