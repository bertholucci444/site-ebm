import { comoFunciona, comoFuncionaSecao, pagamento } from '../data/site'
import { Icon } from './Icon'
import { SectionHead } from './SectionHead'
import { Title } from './Title'

/** Passo a passo + regra de pagamento (50% no Pix pra começar). */
export function HowItWorks() {
  return (
    <section id="como-funciona" aria-labelledby="como-title" className="section">
      <div className="container-x">
        <SectionHead rotulo={comoFuncionaSecao.rotulo} titulo={comoFuncionaSecao.titulo} id="como-title" />
        <ol className="grid gap-6 md:grid-cols-4">
          {comoFunciona.map((s, i) => (
            <li key={s.titulo} className="relative flex gap-4 md:block" data-reveal>
              <span aria-hidden="true" className="display w-11 shrink-0 text-5xl">{i + 1}</span>
              <div className="md:mt-4">
                <h3 className="text-lg font-extrabold text-white">{s.titulo}</h3>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-cinza">{s.texto}</p>
              </div>
            </li>
          ))}
        </ol>

        <div id="pagamento" className="mt-12 grid gap-7 border-t border-line pt-10 md:mt-16 md:pt-14 lg:grid-cols-[1fr_1.1fr] lg:items-center" data-reveal>
          <div>
            <p className="rotulo mb-3">{pagamento.rotulo}</p>
            <Title as="h3" text={pagamento.titulo} className="text-[clamp(1.7rem,5.6vw,2.6rem)]" />
          </div>
          <div>
            <ol className="grid grid-cols-2 gap-3">
              {pagamento.passos.map((p, i) => (
                <li key={p.quando} className={`rounded-2xl p-4 md:p-5 ${i === 0 ? 'bg-off' : 'border border-line'}`}>
                  <p className={`display text-5xl ${i === 0 ? '!text-ink' : ''}`}>{p.pct}</p>
                  <p className={`mt-2 font-extrabold ${i === 0 ? 'text-ink' : 'text-white'}`}>{p.quando}</p>
                  <p className={`mt-1 text-sm leading-snug ${i === 0 ? 'text-ink/75' : 'text-cinza'}`}>{p.texto}</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 flex gap-2.5 text-sm leading-relaxed text-texto">
              <Icon name="check" className="mt-0.5 size-4 shrink-0 text-cinza" /> {pagamento.nota}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
