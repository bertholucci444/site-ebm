import { useCallback, useEffect, useState } from 'react'
import { appFinancas } from '../data/site'
import { backend, diasAte, erroAmigavel, type Backend, type CortesiaPendente, type PerfilAdmin, type Plano } from '../lib/conta'
import { Aviso, Campo, Carregando, Cartao, Casca, dataBR, montar } from './Casca'

const selo: Record<string, string> = {
  pago: 'border-[#3ddc97]/60 text-[#9ff0cb]',
  cortesia: 'border-[#7cc4ff]/60 text-[#bfe2ff]',
  teste: 'border-roxo/60 text-roxo-claro',
  acabou: 'border-[#ffb36b]/60 text-[#ffd2a6]',
  bloqueado: 'border-[#ff6b81]/60 text-[#ffc2cc]',
}

function rotuloPlano(p: PerfilAdmin) {
  if (p.plano === 'teste') return p.acesso ? `Teste · ${diasAte(p.testeAte)}d` : 'Teste acabou'
  return { pago: 'Pago', cortesia: 'Cortesia', bloqueado: 'Bloqueado' }[p.plano]
}

function Pessoa({ p, b, recarregar }: { p: PerfilAdmin; b: Backend; recarregar: () => void }) {
  const [ocupado, setOcupado] = useState(false)
  const [erro, setErro] = useState('')
  const avisou = p.pixAvisadoEm && p.plano !== 'pago' && p.plano !== 'cortesia'
  const acao = async (f: () => Promise<void>) => {
    setOcupado(true)
    setErro('')
    try {
      await f()
      recarregar()
    } catch (e) {
      setErro(erroAmigavel(e))
    }
    setOcupado(false)
  }
  const plano = (novo: Plano, pergunta?: string) => () => {
    if (pergunta && !confirm(pergunta)) return
    acao(() => b.admin.definirPlano(p.id, novo))
  }
  const chave = p.plano === 'teste' && !p.acesso ? 'acabou' : p.plano

  return (
    <li className={`rounded-2xl border bg-card/70 p-4 md:p-5 ${avisou ? 'border-[#3ddc97]/70 shadow-[0_0_30px_-12px_rgba(61,220,151,.6)]' : 'border-line'}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-extrabold text-white">{p.nome || 'Sem nome'}{p.admin && <span className="ml-2 text-xs font-bold text-roxo-claro">ADMIN</span>}</p>
          <p className="break-all text-sm text-cinza">{p.email}</p>
        </div>
        <span className={`shrink-0 rounded-full border px-3 py-1 text-xs font-bold ${selo[chave]}`}>{rotuloPlano(p)}</span>
      </div>
      <p className="mt-2 text-xs text-cinza">
        Criou em {dataBR(p.criadoEm)}
        {p.plano === 'teste' && ` · teste até ${dataBR(p.testeAte)}`}
        {p.pagoEm && ` · pagou em ${dataBR(p.pagoEm)}`}
        {p.obs && ` · ${p.obs}`}
      </p>
      {avisou && <p className="mt-2 text-sm font-bold text-[#9ff0cb]">Avisou que pagou o Pix em {dataBR(p.pixAvisadoEm!)}. Confira o extrato e confirme.</p>}
      {erro && <div className="mt-3"><Aviso>{erro}</Aviso></div>}
      <div className="mt-4 flex flex-wrap gap-2">
        {p.plano !== 'pago' && (
          <button type="button" disabled={ocupado} onClick={plano('pago', `Confirmar o Pix de ${p.email}? O acesso fica liberado pra sempre.`)} className="btn btn-primary !min-h-10 !px-4 !py-2 text-sm">
            Confirmar Pix
          </button>
        )}
        {p.plano !== 'cortesia' && (
          <button type="button" disabled={ocupado} onClick={plano('cortesia')} className="btn btn-ghost !min-h-10 !px-4 !py-2 text-sm">
            Dar cortesia
          </button>
        )}
        <button type="button" disabled={ocupado} onClick={() => acao(() => b.admin.estenderTeste(p.id, 7))} className="btn btn-ghost !min-h-10 !px-4 !py-2 text-sm">
          +7 dias de teste
        </button>
        {p.plano !== 'bloqueado' && !p.admin && (
          <button type="button" disabled={ocupado} onClick={plano('bloqueado', `Pausar o acesso de ${p.email}?`)} className="btn btn-ghost !min-h-10 !px-4 !py-2 text-sm text-[#ffc2cc]">
            Pausar acesso
          </button>
        )}
      </div>
    </li>
  )
}

function Admin() {
  const [b, setB] = useState<Backend | null>(null)
  const [estado, setEstado] = useState<'carregando' | 'negado' | 'ok' | 'sem-banco'>('carregando')
  const [lista, setLista] = useState<PerfilAdmin[]>([])
  const [pendentes, setPendentes] = useState<CortesiaPendente[]>([])
  const [busca, setBusca] = useState('')
  const [erro, setErro] = useState('')
  const [email, setEmail] = useState('')
  const [obs, setObs] = useState('')
  const [msgCortesia, setMsgCortesia] = useState<{ tipo: 'ok' | 'erro'; texto: string } | null>(null)

  const recarregar = useCallback(
    async (be = b, q = busca) => {
      if (!be) return
      try {
        const [l, pend] = await Promise.all([be.admin.listar(q), be.admin.pendentes()])
        setLista(l)
        setPendentes(pend)
        setErro('')
      } catch (e) {
        setErro(erroAmigavel(e))
      }
    },
    [b, busca],
  )

  useEffect(() => {
    backend().then(async (be) => {
      setB(be)
      if (!be.configurado) return setEstado('sem-banco')
      const a = await be.meuAcesso().catch(() => null)
      if (!a) return location.replace('/entrar/?volta=/admin/')
      if (!a.admin) return setEstado('negado')
      setEstado('ok')
      recarregar(be, '')
    })
  }, [])

  useEffect(() => {
    if (estado !== 'ok') return
    const t = setTimeout(() => recarregar(b, busca), 300)
    return () => clearTimeout(t)
  }, [busca])

  const darCortesia = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!b) return
    setMsgCortesia(null)
    try {
      const r = await b.admin.cortesiaEmail(email, obs.trim() || undefined)
      setMsgCortesia({
        tipo: 'ok',
        texto: r === 'liberado' ? `Pronto: ${email} já tem acesso liberado.` : `Guardado: quando ${email} criar a conta, o acesso já entra liberado.`,
      })
      setEmail('')
      setObs('')
      recarregar()
    } catch (err) {
      setMsgCortesia({ tipo: 'erro', texto: erroAmigavel(err) })
    }
  }

  if (estado === 'carregando') return <Casca><Carregando /></Casca>
  if (estado === 'sem-banco')
    return (
      <Casca>
        <h1 className="display text-4xl">ADMIN</h1>
        <div className="mt-6"><Aviso tipo="info">O banco de dados ainda não está ligado.</Aviso></div>
      </Casca>
    )
  if (estado === 'negado')
    return (
      <Casca>
        <h1 className="display text-4xl">ADMIN</h1>
        <div className="mt-6"><Aviso>Essa área é só do admin.</Aviso></div>
        <a href="/conta/" className="btn btn-ghost mt-5 w-full">Ir pra minha conta</a>
      </Casca>
    )

  const total = lista.length
  const conta = (f: (p: PerfilAdmin) => boolean) => lista.filter(f).length
  const resumo = [
    { n: total, t: 'contas' },
    { n: conta((p) => p.plano === 'teste' && p.acesso), t: 'em teste' },
    { n: conta((p) => p.plano === 'pago'), t: 'pagaram' },
    { n: conta((p) => p.plano === 'cortesia'), t: 'cortesias' },
    { n: conta((p) => !!p.pixAvisadoEm && p.plano !== 'pago' && p.plano !== 'cortesia'), t: 'avisaram Pix' },
  ]

  return (
    <Casca largura="max-w-4xl">
      <p className="rotulo mb-3">PAINEL DO ADMIN · {appFinancas.nome.toUpperCase()}</p>
      <h1 className="display text-[clamp(2.2rem,8vw,3.4rem)]">QUEM USA O APP</h1>

      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {resumo.map((r) => (
          <div key={r.t} className="flex flex-col-reverse rounded-2xl border border-line bg-card/70 px-4 py-3">
            <dt className="text-xs text-cinza">{r.t}</dt>
            <dd className="display text-3xl">{r.n}</dd>
          </div>
        ))}
      </dl>
      {busca && <p className="mt-2 text-xs text-cinza">Números da busca atual.</p>}

      <Cartao className="mt-6">
        <h2 className="text-lg font-extrabold text-white">Dar acesso grátis pra um conhecido</h2>
        <p className="mt-1 text-sm text-cinza">Funciona mesmo se a pessoa ainda não criou conta: quando ela se cadastrar com esse e-mail, entra liberada.</p>
        <form onSubmit={darCortesia} className="mt-4 grid gap-3 sm:grid-cols-[1.3fr_1fr_auto] sm:items-end">
          <Campo id="cortesia-email" rotulo="E-mail da pessoa" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="amigo@exemplo.com" />
          <Campo id="cortesia-obs" rotulo="Anotação (opcional)" value={obs} onChange={(e) => setObs(e.target.value)} placeholder="Ex.: primo, cliente da loja X" maxLength={80} />
          <button type="submit" className="btn btn-primary !min-h-[50px]">Liberar</button>
        </form>
        {msgCortesia && <div className="mt-3"><Aviso tipo={msgCortesia.tipo}>{msgCortesia.texto}</Aviso></div>}
        {pendentes.length > 0 && (
          <div className="mt-5">
            <p className="text-sm font-bold text-white">Esperando criar conta ({pendentes.length})</p>
            <ul className="mt-2 divide-y divide-line rounded-xl border border-line">
              {pendentes.map((c) => (
                <li key={c.email} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
                  <span className="min-w-0 break-all text-texto">
                    {c.email}
                    {c.obs && <span className="text-cinza"> · {c.obs}</span>}
                  </span>
                  <button
                    type="button"
                    className="shrink-0 text-xs font-bold text-[#ffc2cc] hover:underline"
                    onClick={async () => {
                      if (!b || !confirm(`Cancelar a cortesia de ${c.email}?`)) return
                      await b.admin.removerCortesia(c.email).catch((e) => setErro(erroAmigavel(e)))
                      recarregar()
                    }}
                  >
                    Cancelar
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Cartao>

      <div className="mt-8">
        <label htmlFor="busca" className="sr-only">Buscar por nome ou e-mail</label>
        <input
          id="busca"
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar por nome ou e-mail"
          className="w-full rounded-full border border-line bg-card px-5 py-3 text-base text-white placeholder:text-cinza/70 focus:border-white focus:outline-none"
        />
      </div>
      {erro && <div className="mt-4"><Aviso>{erro}</Aviso></div>}
      {b && (
        <ul className="mt-5 space-y-3">
          {lista.map((p) => (
            <Pessoa key={p.id} p={p} b={b} recarregar={() => recarregar()} />
          ))}
          {lista.length === 0 && <li className="py-10 text-center text-cinza">{busca ? 'Ninguém encontrado.' : 'Ninguém criou conta ainda.'}</li>}
        </ul>
      )}
    </Casca>
  )
}

montar(<Admin />)
