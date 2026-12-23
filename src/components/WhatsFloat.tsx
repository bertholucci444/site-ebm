import { useEffect, useState } from 'react'
import { waLink } from '../lib/wa'
import { Icon } from './Icon'

/** Botão flutuante do WhatsApp: aparece depois do hero. */
export function WhatsFloat() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 1.1)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chamar no WhatsApp (abre em nova aba)"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-50 grid size-16 place-items-center rounded-full bg-roxo-botao text-white shadow-[0_0_24px_color-mix(in_srgb,var(--color-roxo)_55%,transparent),0_0_80px_color-mix(in_srgb,var(--color-roxo)_25%,transparent)] transition-all duration-500 ease-out hover:scale-105 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <span aria-hidden="true" className="absolute inset-0 rounded-full border border-roxo-claro/60 motion-safe:animate-ping [animation-duration:2.4s]" />
      <Icon name="chat" className="size-7" />
    </a>
  )
}
