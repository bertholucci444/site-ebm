import { Sparkle } from './Icon'
import { Title } from './Title'

export function SectionHead({ rotulo, titulo, sub, id, center }: { rotulo?: string; titulo: string; sub?: string; id: string; center?: boolean }) {
  return (
    <header className={`mb-10 md:mb-14 ${center ? 'text-center mx-auto' : ''} max-w-3xl`}>
      {rotulo && (
        <p className={`rotulo mb-4 flex items-center gap-2 ${center ? 'justify-center' : ''}`} data-reveal>
          <Sparkle className="size-2.5 text-roxo" /> {rotulo}
        </p>
      )}
      <Title text={titulo} id={id} className="text-[clamp(2.25rem,8vw,4.75rem)]" />
      {sub && (
        <p className="mt-5 text-base md:text-lg text-cinza max-w-xl" data-reveal style={center ? { marginInline: 'auto' } : undefined}>
          {sub}
        </p>
      )}
    </header>
  )
}
