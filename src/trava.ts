/* Trava do app EBM Gastos (/app/).
   Roda antes do app aparecer: confere se a pessoa está logada e se tem acesso
   (teste grátis valendo, pagou ou ganhou cortesia). Se não tiver, manda para o login ou para a conta.
   Sem internet, libera por até 7 dias desde a última conferência (o app funciona offline). */
import { backend, bancoConfigurado } from './lib/conta'

const CACHE = 'ebm-acesso-cache'
const SETE_DIAS = 7 * 86_400_000

const liberar = () => document.documentElement.classList.remove('trava-espera')
const irPara = (url: string) => location.replace(url)

function lerCache(): number {
  try {
    return Number(localStorage.getItem(CACHE)) || 0
  } catch {
    return 0
  }
}
function gravarCache(ate: number | null) {
  try {
    if (ate) localStorage.setItem(CACHE, String(ate))
    else localStorage.removeItem(CACHE)
  } catch {
    /* sem armazenamento */
  }
}

async function conferir() {
  if (!bancoConfigurado) return irPara('/conta/?motivo=sem-banco')
  let acesso
  try {
    const b = await backend()
    acesso = await b.meuAcesso()
  } catch {
    // sem internet (ou banco fora do ar): usa a última conferência
    if (lerCache() > Date.now()) return liberar()
    return irPara('/conta/?motivo=offline')
  }
  if (!acesso) {
    gravarCache(null)
    return irPara('/entrar/?volta=/app/')
  }
  if (!acesso.acesso) {
    gravarCache(null)
    return irPara(`/conta/?motivo=${acesso.plano === 'bloqueado' ? 'bloqueado' : 'fim-teste'}`)
  }
  const limite = acesso.plano === 'teste' ? Math.min(acesso.testeAte.getTime(), Date.now() + SETE_DIAS) : Date.now() + SETE_DIAS
  gravarCache(limite)
  liberar()
}

conferir()
