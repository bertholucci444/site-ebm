import { useEffect, useRef } from 'react'
import { lockScroll } from '../lib/motion'
import { Icon } from './Icon'

type Item = { arquivo: string; titulo: string; filtro: string; w: number; h: number; pasta?: string }
type Props = { items: Item[]; index: number; onIndex: (i: number) => void; onClose: () => void }

export function Lightbox({ items, index, onIndex, onClose }: Props) {
  const dialog = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const item = items[index]
  const n = items.length
  const prev = () => onIndex((index - 1 + n) % n)
  const next = () => onIndex((index + 1) % n)

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    lockScroll(true)
    closeBtn.current?.focus()
    return () => {
      lockScroll(false)
      opener?.focus()
    }
  }, [])

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 })
  }, [index])

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose()
    else if (e.key === 'ArrowRight') next()
    else if (e.key === 'ArrowLeft') prev()
    else if (e.key === 'Tab' && dialog.current) {
      const f = [...dialog.current.querySelectorAll<HTMLElement>('button')]
      const i = f.indexOf(document.activeElement as HTMLElement)
      if (e.shiftKey && i <= 0) {
        e.preventDefault()
        f[f.length - 1].focus()
      } else if (!e.shiftKey && i === f.length - 1) {
        e.preventDefault()
        f[0].focus()
      }
    }
  }

  // swipe no celular
  const touch = useRef<number | null>(null)

  return (
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.titulo} (${index + 1} de ${n})`}
      onKeyDown={onKey}
      className="fixed inset-0 z-[75] flex flex-col bg-ink/95 backdrop-blur-xl"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return
        const dx = e.changedTouches[0].clientX - touch.current
        if (Math.abs(dx) > 60) (dx < 0 ? next : prev)()
        touch.current = null
      }}
    >
      <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-8">
        <p className="min-w-0 truncate text-sm font-bold text-white">
          <span className="text-roxo-claro mr-2">{String(index + 1).padStart(2, '0')}/{String(n).padStart(2, '0')}</span>
          {item.titulo}
        </p>
        <button ref={closeBtn} type="button" onClick={onClose} className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-white hover:border-roxo" aria-label="Fechar">
          <Icon name="close" className="size-5" />
        </button>
      </div>
      <div ref={scroller} className="relative flex-1 overflow-y-auto overscroll-contain px-4 pb-24 md:px-24" data-lenis-prevent onClick={(e) => e.target === e.currentTarget && onClose()}>
        <img
          key={item.arquivo}
          src={`/img/${item.pasta ?? 'portfolio'}/${item.arquivo}-full.webp`}
          width={item.w}
          height={item.h}
          alt={item.titulo}
          className={`mx-auto rounded-xl shadow-[0_30px_120px_-30px_color-mix(in_srgb,var(--color-roxo)_50%,transparent)] ${item.h / item.w > 2 ? 'w-full max-w-xl' : 'max-h-[78svh] w-auto object-contain'}`}
        />
      </div>
      <div className="pointer-events-none fixed inset-x-0 bottom-5 flex justify-center gap-3 md:inset-y-0 md:bottom-auto md:items-center md:justify-between md:px-6">
        <button type="button" onClick={prev} className="pointer-events-auto grid size-12 place-items-center rounded-full border border-line bg-card/90 text-white hover:border-roxo" aria-label="Trabalho anterior">
          <Icon name="left" className="size-5" />
        </button>
        <button type="button" onClick={next} className="pointer-events-auto grid size-12 place-items-center rounded-full border border-line bg-card/90 text-white hover:border-roxo" aria-label="Próximo trabalho">
          <Icon name="right" className="size-5" />
        </button>
      </div>
    </div>
  )
}
