import { ctaFinal, regraPagamento } from '../data/site'
import { Title } from './Title'
import { WaButton } from './WaButton'

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-[linear-gradient(140deg,var(--color-roxo-topo),var(--color-roxo-fundo))] px-5 py-20 text-center md:py-28">
      <svg aria-hidden="true" viewBox="0 0 1200 500" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
        <ellipse cx="600" cy="250" rx="640" ry="150" transform="rotate(-20 600 250)" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="container-x relative">
        <Title text={ctaFinal.titulo.replace(/\*\*/g, '')} id="cta-title" className="mx-auto max-w-4xl text-[clamp(2.4rem,9.5vw,5.75rem)]" />
        <p className="mx-auto mt-6 max-w-md text-lg font-semibold text-white">{ctaFinal.texto}</p>
        <WaButton label={ctaFinal.botao} variant="white" className="mt-8 !min-h-16 !px-9 text-lg" />
        <p className="mx-auto mt-5 max-w-md text-sm font-semibold text-white">{regraPagamento}</p>
      </div>
    </section>
  )
}
