import { Icon } from './Icon'
import { waLink } from '../lib/wa'

type Props = { label: string; message?: string; className?: string; variant?: 'primary' | 'ghost' | 'escuro' }

export function WaButton({ label, message, className = '', variant = 'primary' }: Props) {
  const cls = variant === 'escuro' ? 'btn bg-ink text-white hover:bg-[#1d1d21]' : variant === 'ghost' ? 'btn btn-ghost' : 'btn btn-primary'
  return (
    <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className={`${cls} ${className}`}>
      <Icon name="whats" className="size-5 shrink-0" />
      <span>{label}</span>
      <span className="sr-only"> (abre o WhatsApp em uma nova aba)</span>
    </a>
  )
}
