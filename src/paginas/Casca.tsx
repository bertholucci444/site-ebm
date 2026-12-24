import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { contato } from '../data/site'
import { waLink } from '../lib/wa'
import { Icon } from '../components/Icon'
import '../index.css'

/** Moldura das páginas de conta (login, minha conta, admin): fundo, topo simples e rodapé. */
export function Casca({ children, largura = 'max-w-md' }: { children: ReactNode; largura?: string }) {
  return (
    <>
      <header className="border-b border-line/70 bg-ink/75 backdrop-blur-xl">
        <div className="container-x flex h-16 items-center justify-between px-5 md:px-8">
          <a href="/" className="flex items-center" aria-label="EBM Studio, voltar ao site">
            <img src="/img/ebm-assinatura-220.webp?v=2" srcSet="/img/ebm-assinatura-220.webp?v=2 1x, /img/ebm-assinatura-440.webp?v=2 2x" width={150} height={50} alt="EBM Studio" className="h-9 w-auto" />
          </a>
          <a href="/" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm font-bold text-white transition-colors hover:border-white/40">
            <Icon name="left" className="size-4" /> Voltar ao site
          </a>
        </div>
      </header>
      <main id="conteudo" className={`relative mx-auto w-full ${largura} px-5 pb-20 pt-10 md:pt-14`}>
        {children}
      </main>
      <footer className="border-t border-line px-5 py-8 text-center text-sm text-cinza">
        Dúvida?{' '}
        <a href={waLink('Oi, Eduardo! Preciso de ajuda com a minha conta do site.')} target="_blank" rel="noopener noreferrer" className="font-bold text-white hover:underline">
          Chama no WhatsApp {contato.whatsappVisivel}
        </a>
        <a href="/privacidade/" className="mt-3 block hover:text-white">Privacidade</a>
      </footer>
    </>
  )
}

export function montar(pagina: ReactNode) {
  document.documentElement.classList.add('js')
  createRoot(document.getElementById('root')!).render(<StrictMode>{pagina}</StrictMode>)
}

export function Cartao({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`glass rounded-3xl p-6 md:p-8 ${className}`}>{children}</div>
}

export function Campo({
  id,
  rotulo,
  dica,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { id: string; rotulo: string; dica?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-white">
        {rotulo}
      </label>
      <input
        id={id}
        {...props}
        className="w-full rounded-xl border border-line bg-ink px-4 py-3 text-base text-white placeholder:text-cinza/70 focus:border-white focus:outline-none"
      />
      {dica && <p className="mt-1.5 text-xs text-cinza">{dica}</p>}
    </div>
  )
}

export function Aviso({ tipo = 'erro', children }: { tipo?: 'erro' | 'ok' | 'info'; children: ReactNode }) {
  const cor = tipo === 'erro' ? 'border-[#ff6b81]/50 bg-[#ff6b81]/10 text-[#ffc2cc]' : tipo === 'ok' ? 'border-[#3ddc97]/50 bg-[#3ddc97]/10 text-[#b9f5da]' : 'border-roxo/50 bg-roxo/10 text-[#e2ccff]'
  return (
    <p role={tipo === 'erro' ? 'alert' : 'status'} className={`rounded-xl border px-4 py-3 text-sm leading-relaxed ${cor}`}>
      {children}
    </p>
  )
}

export function Carregando({ texto = 'Carregando…' }: { texto?: string }) {
  return (
    <p className="flex items-center justify-center gap-3 py-16 text-cinza" role="status">
      <span className="size-5 animate-spin rounded-full border-2 border-line border-t-roxo" aria-hidden="true" />
      {texto}
    </p>
  )
}

/** Lê ?volta= com segurança (só caminhos do próprio site). */
export function destinoSeguro(padrao: string): string {
  const v = new URLSearchParams(location.search).get('volta') || ''
  try {
    const u = new URL(v, location.origin)
    // confere o endereço já resolvido: nada de mandar a pessoa pra outro site
    if (v.startsWith('/') && u.origin === location.origin && ['/conta/', '/app/', '/admin/'].includes(u.pathname)) return u.pathname
  } catch {
    /* endereço inválido */
  }
  return padrao
}

export const dataBR = (d: Date) => d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
