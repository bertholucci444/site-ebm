import { useEffect, useRef } from 'react'
import { comoFunciona, comoFuncionaSecao, regraPagamento } from '../data/site'
import { gsap } from '../lib/motion'
import { prefersReducedMotion } from '../lib/device'
import { SectionHead } from './SectionHead'
import { Sparkle } from './Icon'

export function HowItWorks() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      el.querySelectorAll<SVGPathElement>('[data-draw]').forEach((path) => {
        gsap.fromTo(
          path,
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: el.querySelector('[data-steps]'), start: 'top 75%', end: 'bottom 55%', scrub: 0.6 } },
        )
      })
      el.querySelectorAll('[data-step]').forEach((step) => {
        gsap.fromTo(
          step.querySelector('[data-node]'),
          { scale: 0.6, boxShadow: '0 0 0 rgba(166,60,255,0)', borderColor: '#26272B' },
          {
            scale: 1,
            boxShadow: '0 0 24px rgba(166,60,255,.55), 0 0 80px rgba(166,60,255,.25)',
            borderColor: '#A63CFF',
            duration: 0.6,
            ease: 'back.out(2)',
            scrollTrigger: { trigger: step, start: 'top 70%', toggleActions: 'play none none reverse' },
          },
        )
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="como-funciona" aria-labelledby="como-title" className="section bg-card/40 overflow-hidden">
      <div className="container-x">
        <SectionHead rotulo={comoFuncionaSecao.rotulo} titulo={comoFuncionaSecao.titulo} id="como-title" />
        <div className="relative" data-steps>
          {/* linha de órbita: horizontal no desktop, vertical no celular */}
          <svg aria-hidden="true" viewBox="0 0 1000 120" preserveAspectRatio="none" className="pointer-events-none absolute left-0 top-0 hidden h-[120px] w-full md:block">
            <path d="M20 60 C 200 -20, 300 140, 500 60 S 800 -20, 980 60" pathLength={1} fill="none" stroke="#26272B" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <path data-draw d="M20 60 C 200 -20, 300 140, 500 60 S 800 -20, 980 60" pathLength={1} strokeDasharray="1" fill="none" stroke="#A63CFF" strokeWidth="2" vectorEffect="non-scaling-stroke" style={{ filter: 'drop-shadow(0 0 6px rgba(166,60,255,.8))' }} />
          </svg>
          <svg aria-hidden="true" viewBox="0 0 40 1000" preserveAspectRatio="none" className="pointer-events-none absolute left-[27px] top-0 h-full w-10 -translate-x-1/2 md:hidden">
            <path d="M20 10 C 40 250, 0 500, 20 750 S 20 950, 20 990" pathLength={1} fill="none" stroke="#26272B" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <path data-draw d="M20 10 C 40 250, 0 500, 20 750 S 20 950, 20 990" pathLength={1} strokeDasharray="1" fill="none" stroke="#A63CFF" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>

          <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
            {comoFunciona.map((s, i) => (
              <li key={s.titulo} data-step className="relative flex gap-5 md:block md:pt-[84px]">
                <span
                  data-node
                  className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border-2 border-roxo bg-ink display text-xl md:absolute md:top-8 md:left-[calc(50%-28px)] md:-translate-y-0"
                >
                  {i + 1}
                </span>
                <div className="pt-1 md:pt-4 md:text-center" data-reveal>
                  <h3 className="display text-[1.6rem] md:text-[1.45rem] lg:text-[1.75rem] leading-[0.95]">{s.titulo}</h3>
                  <p className="mt-3 text-cinza leading-relaxed">{s.texto}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-14 flex items-center justify-center gap-3 text-center rotulo" data-reveal>
            <Sparkle className="size-2.5 shrink-0 text-roxo" /> {regraPagamento} <Sparkle className="size-2.5 shrink-0 text-roxo" />
          </p>
        </div>
      </div>
    </section>
  )
}
