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

/** Liga mouse e giroscópio. Devolve a função que desliga. */
export function startInputListeners(): () => void {
  const mouse = (e: PointerEvent) => {
    // só o mouse inclina o E: no celular, arrastar o dedo pra rolar fazia o E "pular"
    if (e.pointerType !== 'mouse') return
    input.x = (e.clientX / window.innerWidth) * 2 - 1
    input.y = (e.clientY / window.innerHeight) * 2 - 1
  }
  // Giroscópio: o "ponto neutro" é o jeito que a pessoa segura o celular, e acompanha devagar.
  let base: { b: number; g: number } | null = null
  const giro = (e: DeviceOrientationEvent) => {
    if (e.gamma == null || e.beta == null) return
    if (!base) base = { b: e.beta, g: e.gamma }
    base.b += (e.beta - base.b) * 0.02
    base.g += (e.gamma - base.g) * 0.02
    const limite = (v: number) => Math.max(-1, Math.min(1, v))
    input.x = limite((e.gamma - base.g) / 25)
    input.y = limite((e.beta - base.b) / 25)
  }
  window.addEventListener('pointermove', mouse, { passive: true })
  window.addEventListener('deviceorientation', giro, { passive: true })
  return () => {
    window.removeEventListener('pointermove', mouse)
    window.removeEventListener('deviceorientation', giro)
  }
}
