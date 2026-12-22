import type { ElementType } from 'react'

type Props = { text: string; as?: ElementType; className?: string; id?: string }

/** Título da marca. O que estiver entre **asteriscos** fica roxo. */
export function Title({ text, as: Tag = 'h2', className = '', id }: Props) {
  return (
    <Tag id={id} className={`display ${className}`} data-reveal>
      {text.split('**').map((t, i) => (i % 2 ? <span key={i} className="destaque">{t}</span> : t))}
    </Tag>
  )
}
