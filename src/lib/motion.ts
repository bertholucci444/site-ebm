/* Animações e rolagem com o que o navegador já tem (sem biblioteca). */
import { prefersReducedMotion } from './device'

/** Rola até uma âncora (#servicos etc.) respeitando o menu fixo. */
export function scrollToHash(hash: string) {
  const el = document.querySelector<HTMLElement>(hash)
  if (!el) return
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  // leva o foco junto, para quem navega por teclado
  el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}

export function lockScroll(lock: boolean) {
  document.documentElement.style.overflow = lock ? 'hidden' : ''
}

/** Elementos com data-reveal aparecem suavemente quando entram na tela. */
export function iniciarRevelacao(): () => void {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]')
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    els.forEach((el) => (el.dataset.visto = ''))
    return () => {}
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) return
        ;(e.target as HTMLElement).dataset.visto = ''
        io.unobserve(e.target)
      })
    },
    { rootMargin: '0px 0px -6% 0px' },
  )
  els.forEach((el) => io.observe(el))
  return () => io.disconnect()
}
