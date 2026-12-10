import { sobre } from '../data/site'
import { Sparkle } from './Icon'
import { SectionHead } from './SectionHead'

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="section">
      <div className={`container-x grid items-center gap-14 lg:gap-20 ${sobre.foto ? 'lg:grid-cols-[0.9fr_1.1fr]' : 'max-w-4xl'}`}>
        {/* foto com borda de órbita (só aparece quando sobre.foto estiver preenchido no site.ts) */}
        {sobre.foto && (
        <div className="relative mx-auto aspect-square w-[66vw] max-w-[400px]" data-reveal>
          <svg aria-hidden="true" viewBox="0 0 400 400" className="pointer-events-none absolute -inset-[14%] z-10 h-[128%] w-[128%]">
            <ellipse cx="200" cy="262" rx="186" ry="58" transform="rotate(-16 200 262)" fill="none" stroke="#A63CFF" strokeWidth="1.6" style={{ filter: 'drop-shadow(0 0 6px rgba(166,60,255,.9))' }} />
            <g transform="translate(366 202) scale(.22)">
              <path d="M0 -50 C5 -12 12 -5 50 0 C12 5 5 12 0 50 C-5 12 -12 5 -50 0 C-12 -5 -5 -12 0 -50Z" fill="#fff" />
            </g>
          </svg>
          <div className="relative grid h-full w-full place-items-center overflow-hidden rounded-full border border-line bg-[radial-gradient(circle_at_30%_25%,#1d1424,#0d0d10_70%)] shadow-[inset_0_0_80px_rgba(166,60,255,.18)]">
            {sobre.foto ? (
              <img src={sobre.foto} width={800} height={800} alt="Eduardo, criador da EBM Marketing" className="h-full w-full object-cover object-[50%_35%]" loading="lazy" decoding="async" />
            ) : (
              <div className="text-center">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="mx-auto size-14 text-roxo-claro/70" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <circle cx="12" cy="9" r="4" />
                  <path d="M4.5 20c1.5-3.5 4.3-5 7.5-5s6 1.5 7.5 5" strokeLinecap="round" />
                </svg>
                <p className="mt-3 rotulo">foto do Eduardo</p>
              </div>
            )}
          </div>
        </div>
        )}

        <div>
          <SectionHead rotulo={sobre.rotulo} titulo={sobre.titulo} id="sobre-title" />
          <p className="-mt-4 text-lg leading-relaxed text-texto md:text-xl" data-reveal>
            {sobre.texto}
          </p>
          <ul className="mt-10 flex flex-wrap gap-3" data-reveal>
            {sobre.palavras.map((p) => (
              <li key={p} className="glass inline-flex items-center gap-2.5 rounded-full px-5 py-3 font-bold text-white">
                <Sparkle className="size-3 text-roxo" /> {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
