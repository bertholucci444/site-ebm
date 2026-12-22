import { marquee } from '../data/site'
import { Sparkle } from './Icon'

/** Faixa fina com tudo que a EBM faz. */
export function Marquee() {
  const fila = (copia: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={copia || undefined}>
      {marquee.map((m) => (
        <li key={m} className="flex items-center whitespace-nowrap text-xs font-extrabold tracking-[0.14em] text-texto">
          <span className="px-5">{m}</span>
          <Sparkle className="size-2.5 text-roxo-claro" />
        </li>
      ))}
    </ul>
  )
  return (
    <div className="relative overflow-hidden border-y border-line bg-card py-3.5">
      <h2 className="sr-only">O que a EBM faz</h2>
      <div className="marquee-track flex w-max">
        {fila(false)}
        {fila(true)}
      </div>
    </div>
  )
}
