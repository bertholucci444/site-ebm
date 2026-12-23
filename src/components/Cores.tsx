import { cores } from '../data/provador'

/** Bolinhas de cor + seletor livre. */
export function Cores({ cor, onCor }: { cor: string; onCor: (hex: string) => void }) {
  const livre = !cores.some((c) => c.hex === cor)
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Cor">
      {cores.map((c) => (
        <button
          key={c.hex}
          type="button"
          aria-label={c.nome}
          aria-pressed={c.hex === cor}
          onClick={() => onCor(c.hex)}
          className="size-11 rounded-full border-4 border-ink outline-2 outline-offset-0 outline-transparent transition-[outline-color] aria-pressed:outline-white"
          style={{ background: c.hex }}
        />
      ))}
      <label className={`relative inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-bold text-white focus-within:outline-2 focus-within:outline-white ${livre ? 'border-white' : 'border-[#4a4b52]'}`}>
        <span aria-hidden="true" className="size-4 rounded-full" style={{ background: livre ? cor : 'conic-gradient(#e11d2e,#ffc21a,#1fa85a,#1f6bff,#a63cff,#e11d2e)' }} />
        Outra cor
        <input type="color" value={cor} onChange={(e) => onCor(e.target.value)} className="absolute inset-0 size-full cursor-pointer opacity-0" />
      </label>
    </div>
  )
}
