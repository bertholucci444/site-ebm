import { useEffect, useRef, type ReactNode } from 'react'
import { gsap } from '../lib/motion'
import { isTouchLike, prefersReducedMotion } from '../lib/device'

/** Botão magnético: o filho é puxado levemente na direção do mouse. */
export function Magnetic({ children, strength = 0.35, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || isTouchLike() || prefersReducedMotion()) return
    const target = el.firstElementChild as HTMLElement | null
    if (!target) return
    const xTo = gsap.quickTo(target, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
    const yTo = gsap.quickTo(target, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      xTo((e.clientX - (r.left + r.width / 2)) * strength)
      yTo((e.clientY - (r.top + r.height / 2)) * strength)
    }
    const leave = () => {
      xTo(0)
      yTo(0)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [strength])
  return (
    <span ref={ref} className={`inline-flex ${className}`}>
      {children}
    </span>
  )
}
