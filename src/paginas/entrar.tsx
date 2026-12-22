import { useEffect, useState } from 'react'
import { appFinancas, conta } from '../data/site'
import { backend, bancoConfigurado, erroAmigavel, type Backend } from '../lib/conta'
import { waLink } from '../lib/wa'
import { Aviso, Campo, Carregando, Cartao, Casca, destinoSeguro, montar } from './Casca'

type Modo = 'entrar' | 'cadastro' | 'esqueci' | 'nova-senha' | 'confira-email' | 'link-enviado'

function Entrar() {
  const params = new URLSearchParams(location.search)
  const inicial: Modo = params.get('modo') === 'nova-senha' ? 'nova-senha' : params.get('cadastro') ? 'cadastro' : 'entrar'
  const volta = destinoSeguro('/conta/')
  const [modo, setModo] = useState<Modo>(inicial)
  const [b, setB] = useState<Backend | null>(null)
  const [carregando, setCarregando] = useState(true)
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState('')
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [verSenha, setVerSenha] = useState(false)

  useEffect(() => {
    backend().then(async (be) => {
      setB(be)
      // já logado? vai direto (menos quando está trocando a senha)
      if (be.configurado && inicial !== 'nova-senha' && (await be.usuario())) return location.replace(volta)
      setCarregando(false)
    })
  }, [])

  const trocar = (m: Modo) => {
    setModo(m)
    setErro('')
    setSenha('')
  }

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!b) return
    setErro('')
    setEnviando(true)
    try {
      if (modo === 'entrar') {
        await b.entrar(email, senha)
        location.replace(volta)
        return
      }
      if (modo === 'cadastro') {
        const r = await b.cadastrar(nome, email, senha)
        if (r.precisaConfirmar) trocar('confira-email')
        else location.replace(volta)
      }
      if (modo === 'esqueci') {
        await b.recuperarSenha(email)
        trocar('link-enviado')
      }
      if (modo === 'nova-senha') {
        await b.novaSenha(senha)
        location.replace('/conta/?senha=ok')
        return
      }
    } catch (err) {
      setErro(erroAmigavel(err))
    }
    setEnviando(false)
  }

  if (carregando) return <Casca><Carregando /></Casca>

  if (!bancoConfigurado || !b?.configurado) {
    return (
      <Casca>
        <h1 className="display text-4xl">ENTRAR</h1>
        <Cartao className="mt-6">
          <Aviso tipo="info">{conta.semBanco}</Aviso>
          <a href={waLink('Oi, Eduardo! Quero testar o EBM Gastos.')} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5 w-full">
            Chamar no WhatsApp
          </a>
        </Cartao>
      </Casca>
    )
  }

  const titulos: Record<Modo, string> = {
    entrar: 'ENTRAR',
    cadastro: 'CRIAR CONTA',
    esqueci: 'ESQUECI A SENHA',
    'nova-senha': 'NOVA SENHA',
    'confira-email': 'CONFIRA SEU E-MAIL',
    'link-enviado': 'LINK ENVIADO',
  }

  return (
    <Casca>
      <p className="rotulo mb-3">SUA CONTA EBM</p>
      <h1 className="display text-[clamp(2.4rem,10vw,3.4rem)]">{titulos[modo]}</h1>
      {modo === 'cadastro' && (
        <p className="mt-3 text-cinza">
          Use o {appFinancas.nome} por {appFinancas.diasTeste} dias grátis. Não precisa de cartão.
        </p>
      )}
      {modo === 'entrar' && <p className="mt-3 text-cinza">Entre pra usar o {appFinancas.nome} e ver a sua conta.</p>}

      {(modo === 'entrar' || modo === 'cadastro') && (
        <div role="tablist" aria-label="Entrar ou criar conta" className="mt-6 grid grid-cols-2 gap-1 rounded-full border border-line bg-card p-1">
          {(['entrar', 'cadastro'] as const).map((m) => (
            <button
              key={m}
              role="tab"
              aria-selected={modo === m}
              type="button"
              onClick={() => trocar(m)}
              className={`rounded-full py-2.5 text-sm font-bold transition-colors ${modo === m ? 'bg-roxo-botao text-white' : 'text-white hover:text-roxo-claro'}`}
            >
              {m === 'entrar' ? 'Entrar' : 'Criar conta'}
            </button>
          ))}
        </div>
      )}

      <Cartao className="mt-5">
        {modo === 'confira-email' ? (
          <div className="space-y-4">
            <Aviso tipo="ok">
              Mandamos um link de confirmação para <strong>{email}</strong>. Abra o e-mail e toque no link pra ativar a conta. Olhe também a caixa de spam.
            </Aviso>
            <button type="button" className="btn btn-ghost w-full" onClick={() => trocar('entrar')}>
              Já confirmei, quero entrar
            </button>
          </div>
        ) : modo === 'link-enviado' ? (
          <div className="space-y-4">
            <Aviso tipo="ok">
              Se existir uma conta com <strong>{email}</strong>, você vai receber um link pra criar uma senha nova. Olhe também o spam.
            </Aviso>
            <button type="button" className="btn btn-ghost w-full" onClick={() => trocar('entrar')}>
              Voltar pro login
            </button>
          </div>
        ) : (
          <form onSubmit={enviar} className="space-y-4" noValidate={false}>
            {modo === 'cadastro' && <Campo id="nome" rotulo="Seu nome" value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="name" maxLength={80} required placeholder="Como posso te chamar?" />}
            {modo !== 'nova-senha' && (
              <Campo id="email" rotulo="E-mail" type="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required placeholder="voce@exemplo.com" />
            )}
            {modo !== 'esqueci' && (
              <div>
                <Campo
                  id="senha"
                  rotulo={modo === 'nova-senha' ? 'Senha nova' : 'Senha'}
                  type={verSenha ? 'text' : 'password'}
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  autoComplete={modo === 'entrar' ? 'current-password' : 'new-password'}
                  minLength={modo === 'entrar' ? undefined : 8}
                  required
                  dica={modo === 'entrar' ? undefined : 'Pelo menos 8 caracteres. Misture letras e números.'}
                />
                <button type="button" onClick={() => setVerSenha((v) => !v)} className="mt-2 text-sm font-bold text-roxo-claro hover:underline" aria-pressed={verSenha}>
                  {verSenha ? 'Esconder senha' : 'Mostrar senha'}
                </button>
              </div>
            )}
            {erro && <Aviso>{erro}</Aviso>}
            <button type="submit" className="btn btn-primary w-full" disabled={enviando}>
              {enviando
                ? 'Aguarde…'
                : modo === 'entrar'
                  ? 'Entrar'
                  : modo === 'cadastro'
                    ? `Criar conta e testar ${appFinancas.diasTeste} dias grátis`
                    : modo === 'esqueci'
                      ? 'Mandar link pro meu e-mail'
                      : 'Salvar senha nova'}
            </button>
            {modo === 'entrar' && (
              <button type="button" onClick={() => trocar('esqueci')} className="block w-full text-center text-sm font-bold text-roxo-claro hover:underline">
                Esqueci a senha
              </button>
            )}
            {modo === 'esqueci' && (
              <button type="button" onClick={() => trocar('entrar')} className="block w-full text-center text-sm font-bold text-roxo-claro hover:underline">
                Lembrei, quero entrar
              </button>
            )}
            {(modo === 'entrar' || modo === 'cadastro') && b.temGoogle && (
              <>
                <p className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-cinza before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">ou</p>
                <button
                  type="button"
                  className="btn btn-ghost w-full"
                  onClick={() => b.entrarGoogle(volta).catch((err) => setErro(erroAmigavel(err)))}
                >
                  Continuar com Google
                </button>
              </>
            )}
            {modo === 'cadastro' && <p className="text-xs leading-relaxed text-cinza">{conta.avisoPrivacidade}</p>}
          </form>
        )}
      </Cartao>
    </Casca>
  )
}

montar(<Entrar />)
