import type { MouseEvent } from 'react'
import { areas, areasSecao, type Area } from '../data/areas'
import { scrollToHash } from '../lib/motion'
import { Icon } from './Icon'
import { Title } from './Title'

/** Vai pra seção da área; se ela tiver aba, já abre a aba certa nos serviços. */
export function irPraArea(e: MouseEvent, a: Area) {
  if (!a.href.startsWith('#')) return
  e.preventDefault()
  if (a.aba) window.dispatchEvent(new CustomEvent('ebm:aba', { detail: a.aba }))
  scrollToHash(a.href)
}

/** As portas de entrada: a pessoa escolhe o que precisa e vai direto pro assunto dela. */
export function Areas() {
  return (
    <section id="areas" aria-labelledby="areas-title" className="section !pb-6 md:!pb-10">
      <div className="container-x">
        <Title text={areasSecao.titulo} id="areas-title" className="mb-6 text-[clamp(1.8rem,6.4vw,3rem)] md:mb-9" />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {areas.map((a) => (
            <li key={a.titulo} className="sm:last:col-span-2 lg:last:col-span-1">
              <a
                href={a.href}
                onClick={(e) => irPraArea(e, a)}
                className="glass group relative isolate flex h-full min-h-80 flex-col justify-end overflow-hidden rounded-2xl p-5 lg:p-4 transition-colors hover:border-white/40 lg:min-h-96"
              >
                <img
                  src={`/img/cards/${a.arte}.webp?v=4`}
                  width={800}
                  height={460}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-x-0 top-0 -z-10 h-44 w-full object-cover transition-transform duration-500 [mask-image:linear-gradient(#000_60%,transparent)] group-hover:scale-105 lg:h-48"
                />
                <span className="block text-lg font-extrabold leading-tight text-white">{a.titulo}</span>
                <span className="mt-1 block text-[0.95rem] leading-snug text-cinza">{a.texto}</span>
                <span className="mt-4 flex items-center gap-2 text-sm font-bold text-white">
                  {a.acao} <Icon name="arrow" className="size-5 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
