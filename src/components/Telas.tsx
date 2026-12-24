import type { Tela } from '../data/telas'

/** Fotos do aplicativo com a legenda em cima. No celular, arrasta pro lado. */
export function Telas({ fotos, className = '' }: { fotos: Tela[]; className?: string }) {
  return (
    <div className={className}>
      <h3 className="text-2xl font-extrabold text-white">Veja por dentro</h3>
      <ul
        tabIndex={0}
        aria-label="Fotos do aplicativo"
        className="-mx-5 mt-6 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-7 lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {fotos.map((f) => (
          <li key={f.arquivo} className="flex w-[70vw] max-w-[280px] shrink-0 snap-start flex-col lg:w-auto lg:max-w-none lg:shrink">
            <h4 className="text-xl leading-tight font-extrabold text-white">{f.titulo}</h4>
            <p className="mt-1 mb-4 leading-snug text-texto">{f.texto}</p>
            <img
              src={`/img/apps/${f.arquivo}.webp?v=1`}
              alt={f.alt}
              width={640}
              height={1313}
              loading="lazy"
              decoding="async"
              className="mt-auto h-auto w-full rounded-[1.8rem] border-[5px] border-[#26262c]"
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
