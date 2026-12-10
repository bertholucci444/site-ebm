import { useEffect, useRef, type ElementType } from 'react'
import { gsap } from '../lib/motion'
import { prefersReducedMotion } from '../lib/device'

/** Separa "TEXTO **DESTAQUE**" em palavras; as que estão entre ** ficam roxas com glow. */
function parse(text: string) {
  const out: { w: string; hl: boolean }[] = []
  text.split(/(\*\*[^*]+\*\*)/).forEach((chunk) => {
    const hl = chunk.startsWith('**')
    chunk
      .replace(/\*\*/g, '')
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w) => out.push({ w, hl }))
  })
  return out
}

type Props = { text: string; as?: ElementType; className?: string; id?: string; immediate?: boolean }

/** Título que surge palavra por palavra ao entrar na tela. */
export function Title({ text, as: Tag = 'h2', className = '', id, immediate }: Props) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      el.classList.add('is-in')
      return
    }
    const spans = el.querySelectorAll('.word > span')
    const tween = gsap.to(spans, {
      yPercent: 0,
      y: 0,
      duration: 1,
      ease: 'expo.out',
      stagger: 0.07,
      onComplete: () => el.classList.add('is-in'), // libera o glow, que o recorte cortava
      delay: immediate ? 0.15 : 0,
      scrollTrigger: immediate ? undefined : { trigger: el, start: 'top 88%', once: true },
    })
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [immediate])
  const words = parse(text)
  return (
    <Tag ref={ref} id={id} className={`display split ${className}`} aria-label={text.replace(/\*\*/g, '')}>
      {words.map((p, i) => (
        <span key={i} aria-hidden="true">
          <span className="word">
            <span className={p.hl ? 'glow-text' : undefined}>{p.w}</span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}
