import { areas, areasSecao } from '../data/areas'
import { scrollToHash } from '../lib/motion'
import { Icon } from './Icon'
import { Title } from './Title'

/** As portas de entrada: a pessoa escolhe o que precisa e vai direto pro assunto dela. */
export function Areas() {
  return (
    <section id="areas" aria-labelledby="areas-title" className="section !pb-6 md:!pb-10">
      <div className="container-x">
        <Title text={areasSecao.titulo} id="areas-title" className="mb-6 text-[clamp(1.8rem,6.4vw,3rem)] md:mb-9" />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((a) => (
            <li key={a.titulo}>
              <a
                href={a.href}
                onClick={(e) => {
                  if (!a.href.startsWith('#')) return
                  e.preventDefault()
                  scrollToHash(a.href)
                }}
                className="glass group flex h-full items-center gap-4 rounded-2xl p-4 transition-colors hover:border-roxo lg:flex-col lg:items-start lg:p-6"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-roxo-botao text-white">
                  <Icon name={a.icon} className="size-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-extrabold leading-tight text-white">{a.titulo}</span>
                  <span className="mt-1 block text-sm leading-snug text-cinza lg:mt-2 lg:text-[0.95rem]">{a.texto}</span>
                </span>
                <span className="flex items-center gap-2 text-sm font-bold text-roxo-claro">
                  <span className="max-lg:sr-only">{a.acao}</span>
                  <Icon name="arrow" className="size-5 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
