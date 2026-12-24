import { ctaFinal, regraPagamento } from '../data/site'
import { Title } from './Title'
import { WaButton } from './WaButton'

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-off px-5 py-20 text-center md:py-28">
      <div className="container-x relative">
        <Title text={ctaFinal.titulo.replace(/\*\*/g, '')} id="cta-title" className="mx-auto max-w-4xl !text-ink text-[clamp(2.4rem,9.5vw,5.75rem)]" />
        <p className="mx-auto mt-6 max-w-md text-lg font-semibold text-ink/80">{ctaFinal.texto}</p>
        <WaButton label={ctaFinal.botao} variant="escuro" className="mt-8 !min-h-16 !px-9 text-lg" />
        <p className="mx-auto mt-5 max-w-md text-sm font-semibold text-ink/70">{regraPagamento}</p>
      </div>
    </section>
  )
}
