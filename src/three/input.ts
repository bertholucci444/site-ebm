/** Estado compartilhado entre a página e a cena 3D (sem re-render do React). */
export const input = {
  /** -1..1 (mouse, toque ou giroscópio) */
  x: 0,
  y: 0,
  /** 0..1: quanto o hero já rolou */
  scroll: 0,
  /** celular: faixa livre (0..1 da altura) entre o menu e o texto do hero, onde o E fica */
  freeTop: 0.08,
  freeBottom: 0.4,
  /** layout largo (texto à esquerda, E à direita) */
  wide: false,
}

/** Mesma regra do @custom-variant wide do CSS */
export const WIDE_QUERY = '(min-width: 1024px), (orientation: landscape) and (max-height: 560px)'

let started = false
export function startInputListeners() {
  if (started) return
  started = true
  window.addEventListener(
    'pointermove',
    (e) => {
      // só o mouse inclina o E: no celular, arrastar o dedo pra rolar fazia o E "pular"
      if (e.pointerType !== 'mouse') return
      input.x = (e.clientX / window.innerWidth) * 2 - 1
      input.y = (e.clientY / window.innerHeight) * 2 - 1
    },
    { passive: true },
  )
  // Giroscópio: funciona direto no Android. No iPhone, só se o navegador já tiver liberado.
  // O "ponto neutro" é o jeito que a pessoa está segurando o celular, e ele acompanha devagar
  // (antes era fixo em 45°: quem segurava de outro jeito via o E sempre torto).
  let base: { b: number; g: number } | null = null
  window.addEventListener(
    'deviceorientation',
    (e) => {
      if (e.gamma == null || e.beta == null) return
      if (!base) base = { b: e.beta, g: e.gamma }
      base.b += (e.beta - base.b) * 0.02
      base.g += (e.gamma - base.g) * 0.02
      const clamp = (v: number) => Math.max(-1, Math.min(1, v))
      input.x = clamp((e.gamma - base.g) / 25)
      input.y = clamp((e.beta - base.b) / 25)
    },
    { passive: true },
  )
}
