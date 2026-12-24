import { useState } from 'react'
import { filtrosPortfolio, portfolio, portfolioSecao, type FiltroPortfolio } from '../data/site'
import { SectionHead } from './SectionHead'
import { Lightbox } from './Lightbox'

const img = (arquivo: string, w: 320 | 480 | 960) => `/img/portfolio/${arquivo}-${w}.webp`
const NO_COMECO = 8 // no celular aparecem 6

export function Portfolio() {
  const [filtro, setFiltro] = useState<FiltroPortfolio | 'Todos'>('Todos')
  const [tudo, setTudo] = useState(false)
  const [aberto, setAberto] = useState<number | null>(null)
  const lista = filtro === 'Todos' ? portfolio : portfolio.filter((p) => p.filtro === filtro)
  const resumido = filtro === 'Todos' && !tudo
  if (portfolio.length === 0) return null

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="section bg-card/40">
      <div className="container-x">
        <SectionHead rotulo={portfolioSecao.rotulo} titulo={portfolioSecao.titulo} sub={portfolioSecao.sub} id="portfolio-title" />
        <div className="abas mb-6" role="group" aria-label="Filtrar trabalhos">
          {(['Todos', ...filtrosPortfolio] as const).map((f) => (
            <button key={f} type="button" aria-pressed={filtro === f} onClick={() => setFiltro(f)} className="aba">
              {f}
            </button>
          ))}
        </div>

        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {(resumido ? lista.slice(0, NO_COMECO) : lista).map((p, i) => (
            <li key={p.arquivo} className={resumido && i >= 6 ? 'max-lg:hidden' : ''}>
              <button type="button" onClick={() => setAberto(i)} className="group block w-full" aria-label={`Ampliar: ${p.titulo}`}>
                <img
                  src={img(p.arquivo, 480)}
                  srcSet={`${img(p.arquivo, 320)} 320w, ${img(p.arquivo, 480)} 480w, ${img(p.arquivo, 960)} 960w`}
                  sizes="(min-width: 1216px) 292px, (min-width: 1024px) 23vw, (min-width: 768px) 31vw, 45vw"
                  width={480}
                  height={600}
                  alt={p.titulo}
                  loading="lazy"
                  decoding="async"
                  className={`aspect-[4/5] w-full rounded-2xl border border-line bg-[#0b0b0d] transition-[border-color,transform] duration-300 group-hover:-translate-y-1 group-hover:border-white/40 ${p.w / p.h > 1.2 ? 'object-contain' : 'object-cover'}`}
                />
              </button>
            </li>
          ))}
        </ul>
        {resumido && lista.length > NO_COMECO && (
          <button type="button" onClick={() => setTudo(true)} className="btn btn-ghost mx-auto mt-8 flex">
            Ver os {lista.length} trabalhos
          </button>
        )}
        {/*
          DEPOIMENTOS: quando um cliente mandar um depoimento, ele entra aqui.
          <figure className="glass mt-12 max-w-2xl rounded-3xl p-8">
            <blockquote className="text-lg text-white">"Texto do depoimento do cliente."</blockquote>
            <figcaption className="rotulo mt-4">Nome do cliente · Nome da loja</figcaption>
          </figure>
        */}
      </div>
      {aberto !== null && <Lightbox items={lista} index={aberto} onIndex={setAberto} onClose={() => setAberto(null)} />}
    </section>
  )
}
