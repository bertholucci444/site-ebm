import { Title } from './Title'

type Props = { rotulo?: string; titulo: string; sub?: string; id: string; className?: string; h1?: boolean }

export function SectionHead({ rotulo, titulo, sub, id, className = 'mb-8 md:mb-12', h1 }: Props) {
  return (
    <header className={`max-w-3xl ${className}`}>
      {rotulo && <p className="rotulo mb-3" data-reveal>{rotulo}</p>}
      <Title as={h1 ? 'h1' : 'h2'} text={titulo} id={id} className="text-[clamp(2rem,7.2vw,3.75rem)]" />
      {sub && <p className="mt-4 max-w-xl text-base text-cinza md:text-lg" data-reveal>{sub}</p>}
    </header>
  )
}
