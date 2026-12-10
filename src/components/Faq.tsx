import { useState } from 'react'
import { faq, faqSecao } from '../data/site'
import { Icon } from './Icon'
import { SectionHead } from './SectionHead'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" aria-labelledby="faq-title" className="section bg-card/40">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHead rotulo={faqSecao.rotulo} titulo={faqSecao.titulo} id="faq-title" />
        <div className="divide-y divide-line border-y border-line" data-reveal>
          {faq.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.p}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-extrabold text-white md:text-xl"
                  >
                    <span className="transition-colors group-hover:text-roxo-claro">{f.p}</span>
                    <span className={`grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-300 ${isOpen ? 'rotate-45 border-roxo bg-roxo-botao' : 'border-line'}`}>
                      <Icon name="plus" className="size-5" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <p className="pb-6 pr-14 text-base leading-relaxed text-cinza md:text-lg">{f.r}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
