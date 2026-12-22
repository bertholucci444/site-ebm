/* Backend de MENTIRA, só para testar as telas no `npm run dev` sem banco (VITE_CONTA_TESTE=1).
   Guarda tudo no navegador. Quem se cadastra com e-mail começando por "admin" vira admin.
   Nunca vai para o site publicado. */
import type { Acesso, Backend, CortesiaPendente, PerfilAdmin, Plano } from './conta'
import { diasAte } from './conta'

type Linha = { id: string; email: string; nome: string | null; senha: string; criadoEm: string; testeAte: string; plano: Plano; pagoEm: string | null; pixAvisadoEm: string | null; obs: string | null; admin: boolean }
type Banco = { usuarios: Linha[]; cortesias: { email: string; obs: string | null; criadoEm: string }[] }

const K_BANCO = 'ebm-conta-teste-banco'
const K_SESSAO = 'ebm-conta-teste-sessao'
const ler = (): Banco => {
  try {
    return JSON.parse(localStorage.getItem(K_BANCO) || '') as Banco
  } catch {
    return { usuarios: [], cortesias: [] }
  }
}
const gravar = (b: Banco) => localStorage.setItem(K_BANCO, JSON.stringify(b))
const atual = () => {
  const id = localStorage.getItem(K_SESSAO)
  return ler().usuarios.find((u) => u.id === id) || null
}
const temAcesso = (u: Linha) => u.plano === 'pago' || u.plano === 'cortesia' || (u.plano === 'teste' && new Date(u.testeAte) > new Date())
const exigirAdmin = () => {
  if (!atual()?.admin) throw new Error('Só o admin pode fazer isso')
}
const ouvintes = new Set<(e: string) => void>()
const avisar = (e: string) => ouvintes.forEach((cb) => cb(e))
const espera = () => new Promise((r) => setTimeout(r, 150))

function mudar(id: string, f: (u: Linha) => void) {
  const b = ler()
  const u = b.usuarios.find((x) => x.id === id)
  if (u) f(u)
  gravar(b)
}

export function criarBackendTeste(): Backend {
  return {
    configurado: true,
    temGoogle: false,
    async usuario() {
      const u = atual()
      return u ? { email: u.email } : null
    },
    async entrar(email, senha) {
      await espera()
      const u = ler().usuarios.find((x) => x.email === email.trim().toLowerCase())
      if (!u || u.senha !== senha) throw new Error('Invalid login credentials')
      localStorage.setItem(K_SESSAO, u.id)
      avisar('SIGNED_IN')
    },
    async cadastrar(nome, email, senha) {
      await espera()
      if (senha.length < 8) throw new Error('Password should be at least 8 characters')
      const b = ler()
      const e = email.trim().toLowerCase()
      if (b.usuarios.some((x) => x.email === e)) throw new Error('User already registered')
      const cort = b.cortesias.find((c) => c.email === e)
      const u: Linha = {
        id: crypto.randomUUID(),
        email: e,
        nome: nome.trim() || null,
        senha,
        criadoEm: new Date().toISOString(),
        testeAte: new Date(Date.now() + 14 * 86_400_000).toISOString(),
        plano: cort ? 'cortesia' : 'teste',
        pagoEm: null,
        pixAvisadoEm: null,
        obs: cort?.obs ?? null,
        admin: e.startsWith('admin'),
      }
      b.usuarios.push(u)
      b.cortesias = b.cortesias.filter((c) => c.email !== e)
      gravar(b)
      localStorage.setItem(K_SESSAO, u.id)
      avisar('SIGNED_IN')
      return { precisaConfirmar: false }
    },
    async entrarGoogle() {
      throw new Error('Google não está ligado no modo de teste')
    },
    async recuperarSenha() {
      await espera()
    },
    async novaSenha(senha) {
      const u = atual()
      if (u) mudar(u.id, (x) => (x.senha = senha))
    },
    async sair() {
      localStorage.removeItem(K_SESSAO)
      avisar('SIGNED_OUT')
    },
    async apagarConta() {
      const u = atual()
      const b = ler()
      gravar({ ...b, usuarios: b.usuarios.filter((x) => x.id !== u?.id) })
      localStorage.removeItem(K_SESSAO)
    },
    async meuAcesso() {
      await espera()
      const u = atual()
      if (!u) return null
      const testeAte = new Date(u.testeAte)
      const a: Acesso = {
        email: u.email,
        nome: u.nome,
        plano: u.plano,
        testeAte,
        pagoEm: u.pagoEm ? new Date(u.pagoEm) : null,
        pixAvisadoEm: u.pixAvisadoEm ? new Date(u.pixAvisadoEm) : null,
        admin: u.admin,
        acesso: temAcesso(u),
        diasRestantes: u.plano === 'teste' ? diasAte(testeAte) : 0,
      }
      return a
    },
    async avisarPix() {
      const u = atual()
      if (u) mudar(u.id, (x) => (x.pixAvisadoEm = new Date().toISOString()))
    },
    async mudarNome(nome) {
      const u = atual()
      if (u) mudar(u.id, (x) => (x.nome = nome.trim() || null))
    },
    aoMudar(cb) {
      ouvintes.add(cb)
      return () => ouvintes.delete(cb)
    },
    admin: {
      async listar(busca) {
        exigirAdmin()
        await espera()
        const q = busca.trim().toLowerCase()
        return ler()
          .usuarios.filter((u) => !q || u.email.includes(q) || (u.nome || '').toLowerCase().includes(q))
          .sort((a, b) => Number(!!b.pixAvisadoEm && !['pago', 'cortesia'].includes(b.plano)) - Number(!!a.pixAvisadoEm && !['pago', 'cortesia'].includes(a.plano)) || b.criadoEm.localeCompare(a.criadoEm))
          .map(
            (u): PerfilAdmin => ({
              id: u.id,
              email: u.email,
              nome: u.nome,
              plano: u.plano,
              criadoEm: new Date(u.criadoEm),
              testeAte: new Date(u.testeAte),
              pagoEm: u.pagoEm ? new Date(u.pagoEm) : null,
              pixAvisadoEm: u.pixAvisadoEm ? new Date(u.pixAvisadoEm) : null,
              obs: u.obs,
              admin: u.admin,
              acesso: temAcesso(u),
            }),
          )
      },
      async definirPlano(id, plano, obs) {
        exigirAdmin()
        mudar(id, (u) => {
          u.plano = plano
          if (plano === 'pago' && !u.pagoEm) u.pagoEm = new Date().toISOString()
          if (obs) u.obs = obs
        })
      },
      async estenderTeste(id, dias) {
        exigirAdmin()
        mudar(id, (u) => {
          u.plano = 'teste'
          u.testeAte = new Date(Math.max(Date.now(), new Date(u.testeAte).getTime()) + dias * 86_400_000).toISOString()
        })
      },
      async cortesiaEmail(email, obs) {
        exigirAdmin()
        const e = email.trim().toLowerCase()
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) throw new Error('E-mail inválido')
        const b = ler()
        const u = b.usuarios.find((x) => x.email === e)
        if (u) {
          u.plano = 'cortesia'
          if (obs) u.obs = obs
          gravar(b)
          return 'liberado'
        }
        b.cortesias = [{ email: e, obs: obs ?? null, criadoEm: new Date().toISOString() }, ...b.cortesias.filter((c) => c.email !== e)]
        gravar(b)
        return 'aguardando-cadastro'
      },
      async pendentes(): Promise<CortesiaPendente[]> {
        exigirAdmin()
        return ler().cortesias.map((c) => ({ email: c.email, obs: c.obs, criadoEm: new Date(c.criadoEm) }))
      },
      async removerCortesia(email) {
        exigirAdmin()
        const b = ler()
        b.cortesias = b.cortesias.filter((c) => c.email !== email.trim().toLowerCase())
        gravar(b)
      },
    },
  }
}
