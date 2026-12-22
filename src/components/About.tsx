import { sobre } from '../data/site'
import { Icon } from './Icon'
import { SectionHead } from './SectionHead'

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="section bg-card/40">
      <div className="container-x grid gap-2 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHead rotulo={sobre.rotulo} titulo={sobre.titulo} id="sobre-title" className="mb-6" />
        <div data-reveal>
          {/* a foto só aparece quando sobre.foto estiver preenchido no site.ts */}
          {sobre.foto && <img src={sobre.foto} width={240} height={240} alt="Eduardo, criador da EBM Marketing" loading="lazy" className="mb-6 size-32 rounded-full border-2 border-roxo object-cover" />}
          <p className="text-lg leading-relaxed text-texto md:text-xl">{sobre.texto}</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {sobre.palavras.map((p) => (
              <li key={p} className="flex items-center gap-2 font-bold text-white">
                <Icon name="check" className="size-4 text-roxo-claro" /> {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
