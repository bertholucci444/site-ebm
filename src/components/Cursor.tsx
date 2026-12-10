import { useEffect, useRef } from 'react'
import { gsap } from '../lib/motion'

/** Cursor customizado: pontinho + anel de órbita que cresce sobre links e botões. Só desktop. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document.documentElement.classList.add('has-cursor')
    const d = dot.current!
    const r = ring.current!
    gsap.set([d, r], { opacity: 1 })
    const dx = gsap.quickTo(d, 'x', { duration: 0.08 })
    const dy = gsap.quickTo(d, 'y', { duration: 0.08 })
    const rx = gsap.quickTo(r, 'x', { duration: 0.45, ease: 'power3.out' })
    const ry = gsap.quickTo(r, 'y', { duration: 0.45, ease: 'power3.out' })
    const move = (e: PointerEvent) => {
      dx(e.clientX)
      dy(e.clientY)
      rx(e.clientX)
      ry(e.clientY)
      const hit = (e.target as Element | null)?.closest?.('a, button, [role="tab"]')
      r.classList.toggle('is-hover', !!hit)
    }
    const leave = () => gsap.to([d, r], { opacity: 0, duration: 0.2 })
    const enter = () => gsap.to([d, r], { opacity: 1, duration: 0.2 })
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    document.addEventListener('pointerenter', enter)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      document.removeEventListener('pointerenter', enter)
    }
  }, [])
  return (
    <>
      <div ref={dot} className="cursor-dot opacity-0" aria-hidden="true" />
      <div ref={ring} className="cursor-ring opacity-0" aria-hidden="true" />
    </>
  )
}
