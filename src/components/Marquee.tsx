import { marquee } from '../data/site'
import { Sparkle } from './Icon'

export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {marquee.map((m) => (
        <li key={m} className="flex items-center">
          <span className="display text-[clamp(1.6rem,5vw,3rem)] px-5 md:px-8 whitespace-nowrap">{m}</span>
          <Sparkle className="size-4 md:size-5 text-roxo drop-shadow-[0_0_10px_rgba(166,60,255,.8)]" />
        </li>
      ))}
    </ul>
  )
  return (
    <div className="relative z-10 overflow-x-clip py-3">
    <div className="relative -mt-[1px] border-y border-line bg-card/80 py-5 md:py-7 overflow-hidden -rotate-[1.5deg] scale-[1.03]">
      <h2 className="sr-only">Serviços em destaque</h2>
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
    </div>
  )
}
