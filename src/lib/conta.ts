/* ==========================================================================
   LOGIN E ACESSO AO APP
   --------------------------------------------------------------------------
   Usa o Supabase (login + banco). Para ligar, coloque na Vercel (ou num .env):
     VITE_SUPABASE_URL=https://xxxx.supabase.co
     VITE_SUPABASE_ANON_KEY=eyJ...
   Sem essas duas, o site funciona normal e o login mostra "em breve".
   Em desenvolvimento dá pra testar sem banco com VITE_CONTA_TESTE=1 (dados ficam só no navegador).
   ========================================================================== */

export type Plano = 'teste' | 'pago' | 'cortesia' | 'bloqueado'

export type Acesso = {
  email: string
  nome: string | null
  plano: Plano
  testeAte: Date
  pagoEm: Date | null
  pixAvisadoEm: Date | null
  admin: boolean
  acesso: boolean
  diasRestantes: number
}

export type PerfilAdmin = Omit<Acesso, 'diasRestantes'> & { id: string; criadoEm: Date; obs: string | null }
export type CortesiaPendente = { email: string; obs: string | null; criadoEm: Date }

export type Backend = {
  configurado: boolean
  temGoogle: boolean
  usuario(): Promise<{ email: string } | null>
  entrar(email: string, senha: string): Promise<void>
  cadastrar(nome: string, email: string, senha: string): Promise<{ precisaConfirmar: boolean }>
  entrarGoogle(volta: string): Promise<void>
  recuperarSenha(email: string): Promise<void>
  novaSenha(senha: string): Promise<void>
  sair(): Promise<void>
  apagarConta(): Promise<void>
  meuAcesso(): Promise<Acesso | null>
  avisarPix(): Promise<void>
  mudarNome(nome: string): Promise<void>
  aoMudar(cb: (evento: string) => void): () => void
  admin: {
    listar(busca: string): Promise<PerfilAdmin[]>
    definirPlano(id: string, plano: Plano, obs?: string): Promise<void>
    estenderTeste(id: string, dias: number): Promise<void>
    cortesiaEmail(email: string, obs?: string): Promise<'liberado' | 'aguardando-cadastro'>
    pendentes(): Promise<CortesiaPendente[]>
    removerCortesia(email: string): Promise<void>
  }
}

const URL_BANCO = import.meta.env.VITE_SUPABASE_URL as string | undefined
const CHAVE_BANCO = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
const MODO_TESTE = import.meta.env.DEV && import.meta.env.VITE_CONTA_TESTE === '1'
/** true quando o login com Google já foi ligado no Supabase (VITE_LOGIN_GOOGLE=1) */
const GOOGLE = import.meta.env.VITE_LOGIN_GOOGLE === '1'

export const bancoConfigurado = Boolean(MODO_TESTE || (URL_BANCO && CHAVE_BANCO))

let pronto: Promise<Backend> | null = null

/** Carrega o backend só quando precisa (a página principal não baixa nada disso). */
export function backend(): Promise<Backend> {
  if (pronto) return pronto
  if (MODO_TESTE) pronto = import('./conta-teste').then((m) => m.criarBackendTeste())
  else if (URL_BANCO && CHAVE_BANCO) pronto = criarSupabase(URL_BANCO, CHAVE_BANCO)
  else pronto = Promise.resolve(semBanco)
  return pronto
}

/** Olha rápido (sem baixar nada) se tem alguém logado neste navegador. */
export function pareceLogado(): boolean {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i) || ''
      if ((k.startsWith('sb-') && k.endsWith('-auth-token')) || k === 'ebm-conta-teste-sessao') return true
    }
  } catch {
    /* sem acesso ao armazenamento */
  }
  return false
}

export function diasAte(data: Date, agora = new Date()): number {
  return Math.max(0, Math.ceil((data.getTime() - agora.getTime()) / 86_400_000))
}

/** Traduz os erros mais comuns do login para português. */
export function erroAmigavel(e: unknown): string {
  const msg = (e as { message?: string })?.message || String(e)
  const m = msg.toLowerCase()
  if (m.includes('invalid login credentials')) return 'E-mail ou senha errados.'
  if (m.includes('email not confirmed')) return 'Falta confirmar o e-mail. Abra o link que enviamos pra você (olhe o spam também).'
  if (m.includes('already registered') || m.includes('already been registered')) return 'Esse e-mail já tem conta. Use "Entrar" ou "Esqueci a senha".'
  if (m.includes('password should be at least') || m.includes('weak')) return 'A senha precisa ter pelo menos 8 caracteres.'
  if (m.includes('rate limit') || m.includes('too many')) return 'Muitas tentativas seguidas. Espere alguns minutos e tente de novo.'
  if (m.includes('invalid email') || m.includes('unable to validate email')) return 'Esse e-mail não parece válido.'
  if (m.includes('failed to fetch') || m.includes('network')) return 'Sem conexão. Confira a internet e tente de novo.'
  if (m.includes('same password') || m.includes('different from the old')) return 'A senha nova precisa ser diferente da antiga.'
  if (m.includes('só o admin')) return 'Só o admin pode fazer isso.'
  return msg
}

const naoConfigurado = () => Promise.reject(new Error('O login ainda não está ligado.'))

const semBanco: Backend = {
  configurado: false,
  temGoogle: false,
  usuario: async () => null,
  entrar: naoConfigurado,
  cadastrar: naoConfigurado,
  entrarGoogle: naoConfigurado,
  recuperarSenha: naoConfigurado,
  novaSenha: naoConfigurado,
  sair: async () => {},
  apagarConta: naoConfigurado,
  meuAcesso: async () => null,
  avisarPix: naoConfigurado,
  mudarNome: naoConfigurado,
  aoMudar: () => () => {},
  admin: {
    listar: naoConfigurado,
    definirPlano: naoConfigurado,
    estenderTeste: naoConfigurado,
    cortesiaEmail: naoConfigurado,
    pendentes: naoConfigurado,
    removerCortesia: naoConfigurado,
  },
}

type LinhaAcesso = {
  email: string
  nome: string | null
  plano: Plano
  teste_ate: string
  pago_em: string | null
  pix_avisado_em: string | null
  admin: boolean
  acesso: boolean
  agora?: string
}

function paraAcesso(r: LinhaAcesso): Acesso {
  const testeAte = new Date(r.teste_ate)
  const agora = r.agora ? new Date(r.agora) : new Date()
  return {
    email: r.email,
    nome: r.nome,
    plano: r.plano,
    testeAte,
    pagoEm: r.pago_em ? new Date(r.pago_em) : null,
    pixAvisadoEm: r.pix_avisado_em ? new Date(r.pix_avisado_em) : null,
    admin: r.admin,
    acesso: r.acesso,
    diasRestantes: r.plano === 'teste' ? diasAte(testeAte, agora) : 0,
  }
}

async function criarSupabase(url: string, chave: string): Promise<Backend> {
  const { createClient } = await import('@supabase/supabase-js')
  const sb = createClient(url, chave, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } })
  const base = `${location.origin}`
  const ok = <R extends { data: unknown; error: unknown }>(r: R): R['data'] => {
    if (r.error) throw r.error
    return r.data
  }

  return {
    configurado: true,
    temGoogle: GOOGLE,
    async usuario() {
      const { data } = await sb.auth.getSession()
      const u = data.session?.user
      return u ? { email: u.email || '' } : null
    },
    async entrar(email, senha) {
      ok(await sb.auth.signInWithPassword({ email: email.trim(), password: senha }))
    },
    async cadastrar(nome, email, senha) {
      const d = ok(
        await sb.auth.signUp({
          email: email.trim(),
          password: senha,
          options: { data: { nome: nome.trim() }, emailRedirectTo: `${base}/conta/` },
        }),
      )
      // o Supabase devolve usuário sem "identities" quando o e-mail já existe
      if (d.user && Array.isArray(d.user.identities) && d.user.identities.length === 0) throw new Error('already registered')
      return { precisaConfirmar: !d.session }
    },
    async entrarGoogle(volta) {
      ok(await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${base}${volta}` } }))
    },
    async recuperarSenha(email) {
      ok(await sb.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${base}/entrar/?modo=nova-senha` }))
    },
    async novaSenha(senha) {
      ok(await sb.auth.updateUser({ password: senha }))
    },
    async sair() {
      await sb.auth.signOut()
    },
    async apagarConta() {
      ok(await sb.rpc('apagar_minha_conta'))
      await sb.auth.signOut({ scope: 'local' })
    },
    async meuAcesso() {
      const { data: s } = await sb.auth.getSession()
      if (!s.session) return null
      const linhas = ok(await sb.rpc('meu_acesso')) as LinhaAcesso[] | null
      return linhas && linhas[0] ? paraAcesso(linhas[0]) : null
    },
    async avisarPix() {
      ok(await sb.rpc('avisar_pix'))
    },
    async mudarNome(nome) {
      ok(await sb.rpc('mudar_nome', { novo: nome }))
    },
    aoMudar(cb) {
      const { data } = sb.auth.onAuthStateChange((evento) => cb(evento))
      return () => data.subscription.unsubscribe()
    },
    admin: {
      async listar(busca) {
        const linhas = ok(await sb.rpc('admin_listar', { busca })) as (LinhaAcesso & { id: string; criado_em: string; obs: string | null })[]
        return (linhas || []).map((r) => {
          const { diasRestantes: _d, ...a } = paraAcesso(r)
          return { ...a, id: r.id, criadoEm: new Date(r.criado_em), obs: r.obs }
        })
      },
      async definirPlano(id, plano, obs) {
        ok(await sb.rpc('admin_definir_plano', { usuario: id, novo_plano: plano, nota: obs ?? null }))
      },
      async estenderTeste(id, dias) {
        ok(await sb.rpc('admin_estender_teste', { usuario: id, dias }))
      },
      async cortesiaEmail(email, obs) {
        return ok(await sb.rpc('admin_cortesia_email', { alvo: email, nota: obs ?? null })) as 'liberado' | 'aguardando-cadastro'
      },
      async pendentes() {
        const linhas = ok(await sb.rpc('admin_cortesias_pendentes')) as { email: string; obs: string | null; criado_em: string }[]
        return (linhas || []).map((r) => ({ email: r.email, obs: r.obs, criadoEm: new Date(r.criado_em) }))
      },
      async removerCortesia(email) {
        ok(await sb.rpc('admin_remover_cortesia', { alvo: email }))
      },
    },
  }
}
