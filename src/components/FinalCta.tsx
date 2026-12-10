import { ctaFinal, regraPagamento } from '../data/site'
import { Title } from './Title'
import { WaButton } from './WaButton'

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-[#8a2be6] px-5 py-24 md:py-36">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(90%_70%_at_20%_0%,#b45cff_0%,transparent_60%),radial-gradient(80%_80%_at_100%_100%,#5b16a8_0%,transparent_60%)]" />
      <svg aria-hidden="true" viewBox="0 0 1200 500" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
        <g transform="rotate(-20 600 250)" fill="none" stroke="#fff">
          <ellipse cx="600" cy="250" rx="640" ry="150" strokeOpacity=".35" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          <ellipse cx="600" cy="250" rx="480" ry="100" strokeOpacity=".18" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
      <div className="container-x relative text-center">
        <Title text={ctaFinal.titulo.replace(/\*\*/g, '')} id="cta-title" className="mx-auto max-w-5xl text-[clamp(2.6rem,11vw,7.5rem)] [text-shadow:0_10px_60px_rgba(40,0,80,.35)]" />
        <p className="mx-auto mt-7 max-w-md text-lg font-semibold text-white md:text-xl" data-reveal>
          {ctaFinal.texto}
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm font-bold text-white/90" data-reveal>
          {regraPagamento}
        </p>
        <div className="mt-10 flex justify-center" data-reveal>
          <WaButton label={ctaFinal.botao} variant="white" className="!min-h-16 !px-9 text-lg" />
        </div>
      </div>
    </section>
  )
}
