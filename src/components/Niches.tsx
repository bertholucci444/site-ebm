import { useState } from 'react'
import { nichos, nichosSecao } from '../data/nichos'
import titulos from '../data/nichos-artes.json'
import { waLink } from '../lib/wa'
import { Icon } from './Icon'
import { Lightbox } from './Lightbox'
import { SectionHead } from './SectionHead'

/** Mostra como ficaria o Instagram de cada tipo de negócio, dentro de um celular. */
export function Niches() {
  const [sel, setSel] = useState(0)
  const [aberta, setAberta] = useState<number | null>(null)
  const n = nichos[sel]
  const artes = (titulos as Record<string, string[]>)[n.id].map((t, i) => ({ arquivo: `${n.id}-${i + 1}`, titulo: t, filtro: `Exemplo · ${n.nome}`, w: 1080, h: 1350, pasta: 'nichos' }))

  return (
    <section id="nichos" aria-labelledby="nichos-title" className="section">
      <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-x-16 lg:grid-cols-[1.1fr_0.9fr] lg:grid-rows-[auto_1fr]">
        <div className="min-w-0">
          <SectionHead rotulo={nichosSecao.rotulo} titulo={nichosSecao.titulo} sub={nichosSecao.sub} id="nichos-title" className="mb-6 md:mb-8" />
          <div className="abas lg:!m-0 lg:!flex-wrap lg:!p-0" role="group" aria-label="Escolha o tipo de negócio">
            {nichos.map((x, i) => (
              <button key={x.id} type="button" aria-pressed={i === sel} onClick={() => setSel(i)} className="aba">
                {x.nome}
              </button>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-8 w-full max-w-[350px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0" aria-live="polite">
          <div className="rounded-[2.6rem] border border-[#3a3b42] bg-[#0d0d10] p-2.5 shadow-[0_40px_100px_-40px_color-mix(in_srgb,var(--color-roxo)_70%,transparent)]">
            <div key={n.id} className="surgir overflow-hidden rounded-[2.1rem] bg-[#0c0c0e] text-white">
              <p className="px-4 pb-2 pt-4 text-center text-sm font-extrabold">{n.usuario}</p>
              <div className="flex items-center gap-4 px-4">
                <img src={`/img/nichos/${n.id}-perfil.webp`} width={76} height={76} alt={`Foto de perfil: ${n.marca}`} loading="lazy" className="size-[76px] shrink-0 rounded-full" />
                <div className="min-w-0">
                  <h3 className="font-extrabold leading-tight">{n.marca}</h3>
                  <p className="mt-0.5 text-[0.78rem] leading-snug text-texto">
                    {n.bio.map((l) => (
                      <span key={l} className="block">{l}</span>
                    ))}
                  </p>
                </div>
              </div>
              <ul className="mt-3.5 flex justify-between px-4" aria-label="Destaques do perfil">
                {n.destaques.map(([t, ic]) => (
                  <li key={t} className="w-[66px] min-w-0 shrink text-center text-[0.65rem] font-bold leading-tight">
                    <span className="mx-auto mb-1 grid size-13 place-items-center rounded-full" style={{ border: `2px solid ${n.cor}`, color: n.cor }}>
                      <Icon name={ic} className="size-5" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <ul className="mt-3.5 grid grid-cols-3 gap-0.5">
                {artes.map((a, i) => (
                  <li key={a.arquivo}>
                    <button type="button" onClick={() => setAberta(i)} className="block w-full" aria-label={`Ampliar: ${a.titulo}`}>
                      <img
                        src={`/img/nichos/${a.arquivo}-240.webp`}
                        width={240}
                        height={300}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="block aspect-[4/5] w-full transition-opacity hover:opacity-85"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 lg:self-start">
          <ul className="mb-6 hidden space-y-2.5 text-texto lg:block">
            {['Foto de perfil e bio que explicam o que você vende', 'Capas dos destaques na mesma identidade', 'Posts com as cores e a letra da sua marca'].map((t) => (
              <li key={t} className="flex gap-3">
                <Icon name="check" className="mt-1 size-4 shrink-0 text-roxo-claro" /> {t}
              </li>
            ))}
          </ul>
          <a
            href={waLink(`Oi, Eduardo! Vi no site o exemplo de ${n.nome.toLowerCase()} e quero um Instagram assim ${n.seu}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full sm:w-auto max-lg:mx-auto max-lg:flex max-lg:max-w-sm"
          >
            <Icon name="chat" className="size-5" /> Quero assim {n.seu}
            <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
          </a>
          <p className="mt-4 max-w-md text-sm text-cinza max-lg:mx-auto max-lg:text-center">{nichosSecao.aviso}</p>
        </div>
      </div>
      {aberta !== null && <Lightbox items={artes} index={aberta} onIndex={setAberta} onClose={() => setAberta(null)} />}
    </section>
  )
}
