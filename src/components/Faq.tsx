import { useState } from 'react'
import { faq, faqSecao } from '../data/site'
import { Icon } from './Icon'
import { SectionHead } from './SectionHead'

const NO_COMECO = 6

export function Faq() {
  const [tudo, setTudo] = useState(false)
  return (
    <section id="faq" aria-labelledby="faq-title" className="section bg-card/40">
      <div className="container-x grid gap-2 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHead rotulo={faqSecao.rotulo} titulo={faqSecao.titulo} id="faq-title" className="mb-6" />
        <div>
          <div className="divide-y divide-line border-y border-line">
            {faq.map((f, i) => (
              <details key={f.p} name="duvidas" className="group" open={i === 0} hidden={!tudo && i >= NO_COMECO}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-4 text-base font-extrabold text-white hover:text-roxo-claro md:py-5 md:text-lg [&::-webkit-details-marker]:hidden">
                  {f.p}
                  <Icon name="plus" className="size-5 shrink-0 text-roxo-claro transition-transform duration-200 group-open:rotate-45" />
                </summary>
                <p className="pb-5 pr-8 leading-relaxed text-cinza">{f.r}</p>
              </details>
            ))}
          </div>
          {!tudo && faq.length > NO_COMECO && (
            <button type="button" onClick={() => setTudo(true)} className="mt-4 min-h-11 font-bold text-roxo-claro hover:underline">
              Ver mais {faq.length - NO_COMECO} dúvidas
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
