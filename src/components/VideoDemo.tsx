import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/device'
import { Icon } from './Icon'

type Props = {
  /** nome do arquivo em public/video, sem extensão (a capa é nome-capa.webp) */
  nome: string
  w: number
  h: number
  /** o que o vídeo mostra, em poucas palavras */
  rotulo: string
  /** descrição completa, lida por leitores de tela */
  roteiro: string
  className?: string
}

/** Vídeo de demonstração: toca sozinho (sem som) quando aparece e pausa quando sai da tela. */
export function VideoDemo({ nome, w, h, rotulo, roteiro, className = '' }: Props) {
  const deitado = w > h
  const id = `roteiro-${nome}`
  const video = useRef<HTMLVideoElement>(null)
  const [tocando, setTocando] = useState(false)
  const [acabou, setAcabou] = useState(false)
  const pausadoPelaPessoa = useRef(false)

  useEffect(() => {
    const v = video.current
    if (!v || prefersReducedMotion()) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !pausadoPelaPessoa.current) v.play().catch(() => {})
        else if (!e.isIntersecting) v.pause()
      },
      { threshold: 0.35 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const alternar = () => {
    const v = video.current
    if (!v) return
    if (v.paused) {
      pausadoPelaPessoa.current = false
      if (acabou) v.currentTime = 0
      v.play().catch(() => {})
    } else {
      pausadoPelaPessoa.current = true
      v.pause()
    }
  }

  return (
    <figure className={`relative isolate mx-auto w-full ${className}`} data-reveal>
      <div className={`relative border border-[#3a3b42] bg-[#0d0d10] ${deitado ? 'rounded-2xl p-1.5' : 'rounded-[2.6rem] p-2'} shadow-[0_40px_100px_-30px_color-mix(in_srgb,var(--color-roxo)_60%,transparent)]`}>
        <video
          ref={video}
          className={`block h-auto w-full bg-ink ${deitado ? 'rounded-xl' : 'rounded-[2.1rem]'}`}
          style={{ aspectRatio: `${w}/${h}` }}
          src={`/video/${nome}.mp4`}
          poster={`/video/${nome}-capa.webp`}
          muted
          playsInline
          preload="none"
          width={w}
          height={h}
          aria-label={rotulo}
          aria-describedby={id}
          onPlay={() => {
            setTocando(true)
            setAcabou(false)
          }}
          onPause={() => setTocando(false)}
          onEnded={() => {
            setTocando(false)
            setAcabou(true)
          }}
        />
        <button
          type="button"
          onClick={alternar}
          className="absolute bottom-5 right-5 grid size-12 place-items-center rounded-full border border-white/20 bg-ink/80 text-white backdrop-blur transition-colors hover:border-roxo"
          aria-label={tocando ? 'Pausar vídeo' : acabou ? 'Assistir de novo' : 'Assistir vídeo'}
        >
          <Icon name={tocando ? 'pause' : acabou ? 'replay' : 'tocar'} className="size-5" />
        </button>
      </div>
      <figcaption id={id} className="sr-only">{roteiro}</figcaption>
      <p className="mt-3 text-center text-xs text-cinza" aria-hidden="true">Pessoas e valores fictícios</p>
      <div className="pointer-events-none absolute -inset-12 -z-10 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-roxo)_30%,transparent),transparent_65%)]" aria-hidden="true" />
    </figure>
  )
}
