import { pagamento } from '../data/site'
import { Icon, Sparkle } from './Icon'
import { Title } from './Title'

/** Bloco de destaque: a produção só começa com o Pix de 50% */
export function Payment() {
  return (
    <section id="pagamento" aria-labelledby="pagamento-title" className="section !py-16 md:!py-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-roxo/50 bg-[radial-gradient(90%_120%_at_0%_0%,rgba(166,60,255,.28),transparent_60%),#0f0d14] p-7 shadow-[0_0_0_1px_rgba(166,60,255,.15),0_40px_120px_-40px_rgba(166,60,255,.6)] md:p-12">
          <svg aria-hidden="true" viewBox="0 0 800 300" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
            <ellipse cx="560" cy="150" rx="380" ry="90" transform="rotate(-14 560 150)" fill="none" stroke="#A63CFF" strokeOpacity=".35" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center">
            <div>
              <p className="rotulo mb-4 flex items-center gap-2 !text-roxo-claro">
                <Sparkle className="size-2.5" /> {pagamento.rotulo}
              </p>
              <Title text={pagamento.titulo} id="pagamento-title" className="text-[clamp(2.1rem,6.5vw,4rem)]" />
              <p className="mt-6 flex items-start gap-3 text-base leading-relaxed text-texto md:text-lg">
                <Icon name="check" className="mt-1 size-5 shrink-0 text-roxo-claro" />
                {pagamento.nota}
              </p>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2">
              {pagamento.passos.map((p, i) => (
                <li key={p.quando} className={`relative rounded-3xl p-6 md:p-7 ${i === 0 ? 'bg-roxo-botao text-white shadow-[0_20px_60px_-20px_rgba(166,60,255,.9)]' : 'border border-line bg-ink/60'}`}>
                  <span className={`text-xs font-extrabold uppercase tracking-[0.18em] ${i === 0 ? 'text-white' : 'text-cinza'}`}>Passo {i + 1}</span>
                  <p className="display mt-3 text-[4.25rem] leading-none md:text-[5rem]">{p.pct}</p>
                  <p className="mt-2 text-lg font-extrabold">{p.quando}</p>
                  <p className={`mt-2 text-[0.95rem] leading-relaxed ${i === 0 ? 'text-white/90' : 'text-cinza'}`}>{p.texto}</p>
                  <span className={`mt-5 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-extrabold ${i === 0 ? 'bg-white text-[#3d0d75]' : 'border border-line text-white'}`}>
                    PIX
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
