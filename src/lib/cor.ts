/* Contas de cor do provador: a partir de uma cor qualquer, monta uma paleta que continua legível. */
type HSL = [number, number, number]

function paraHsl(hex: string): HSL {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const d = max - min
  const l = (max + min) / 2
  if (!d) return [0, 0, l]
  const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  return [h * 60, d / (1 - Math.abs(2 * l - 1)), l]
}

function paraHex([h, s, l]: HSL): string {
  const a = s * Math.min(l, 1 - l)
  const f = (n: number) => {
    const k = (n + h / 30) % 12
    return Math.round((l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255).toString(16).padStart(2, '0')
  }
  return `#${f(0)}${f(8)}${f(4)}`
}

const luz = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contraste = (a: string, b: string) => {
  const [x, y] = [luz(a), luz(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}

/** Clareia (passo > 0) ou escurece a cor até ter contraste suficiente com o fundo. */
export function ajustar(hex: string, fundo: string, minimo: number, passo: number): string {
  const [h, s, l0] = paraHsl(hex)
  let l = l0
  let cor = hex
  while (contraste(cor, fundo) < minimo && (passo > 0 ? l < 1 : l > 0)) {
    l = Math.min(1, Math.max(0, l + passo))
    cor = paraHex([h, s, l])
  }
  return cor
}

export const textoSobre = (hex: string) => (contraste(hex, '#ffffff') >= contraste(hex, '#0c0c0e') * 0.75 ? '#ffffff' : '#0c0c0e')

const INK = '#08080a'
const BRANCO = '#ffffff'
const NOMES = ['', '-claro', '-botao', '-hover', '-titulo', '-topo', '-meio', '-fundo', '-sombra']

/** Pinta o site inteiro com a cor escolhida. Sem cor, volta pro roxo da EBM. */
export function pintarSite(hex: string | null) {
  const raiz = document.documentElement.style
  if (!hex) {
    NOMES.forEach((n) => raiz.removeProperty(`--color-roxo${n}`))
    raiz.removeProperty('--giro')
  } else {
    const botao = ajustar(hex, BRANCO, 4.6, -0.01)
    const [h, s, l] = paraHsl(botao)
    const tom = (k: number) => paraHex([h, s, l * k])
    const cores = [ajustar(hex, INK, 4, 0.01), ajustar(hex, INK, 8, 0.01), botao, tom(0.85), ajustar(hex, INK, 5.5, 0.01), botao, tom(0.68), tom(0.55), tom(0.36)]
    NOMES.forEach((n, i) => raiz.setProperty(`--color-roxo${n}`, cores[i]))
    raiz.setProperty('--giro', `${Math.round(h - 273)}deg`)
  }
  window.dispatchEvent(new Event('ebm:cor'))
}
