import { Icon } from './Icon'
import { Magnetic } from './Magnetic'
import { waLink } from '../lib/wa'

type Props = { label: string; message?: string; className?: string; variant?: 'primary' | 'ghost' | 'white'; magnetic?: boolean; full?: boolean }

export function WaButton({ label, message, className = '', variant = 'primary', magnetic = true, full = false }: Props) {
  const cls =
    variant === 'white'
      ? 'btn bg-white text-ink hover:bg-off shadow-[0_20px_60px_-15px_rgba(0,0,0,.6)]'
      : variant === 'ghost'
        ? 'btn btn-ghost'
        : 'btn btn-primary'
  const a = (
    <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className={`${cls} ${className}`}>
      <Icon name="chat" className="size-5 shrink-0" />
      <span>{label}</span>
      <span className="sr-only"> (abre o WhatsApp em uma nova aba)</span>
    </a>
  )
  return magnetic ? <Magnetic className={full ? 'w-full sm:w-auto' : ''}>{a}</Magnetic> : a
}
