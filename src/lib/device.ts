export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isTouchLike = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches

export const isSmallScreen = () => typeof window !== 'undefined' && window.innerWidth < 768

/** Aparelho fraco ou sem WebGL: fica só a imagem estática do topo. */
export const force3D = () => typeof window !== 'undefined' && new URLSearchParams(location.search).has('3d')

export function canRun3D(): boolean {
  if (typeof window === 'undefined') return false
  if (force3D()) return true // teste: endereço com ?3d=1 sempre mostra o 3D
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  if (nav.connection?.saveData) return false
  if ((nav.hardwareConcurrency ?? 4) <= 2) return false
  if ((nav.deviceMemory ?? 4) < 2) return false
  try {
    const c = document.createElement('canvas')
    const gl = (c.getContext('webgl2') || c.getContext('webgl')) as WebGLRenderingContext | null
    if (!gl) return false
    // WebGL desenhado na CPU (sem placa de vídeo): o 3D ficaria travando
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ''
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    if (/swiftshader|llvmpipe|software|basic render/i.test(renderer)) return false
  } catch {
    return false
  }
  return true
}
