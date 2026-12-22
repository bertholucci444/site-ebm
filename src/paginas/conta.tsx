import { useEffect, useState } from 'react'
import { appFinancas, conta as textos, pix } from '../data/site'
import { backend, bancoConfigurado, erroAmigavel, type Acesso, type Backend } from '../lib/conta'
import { pixCopiaECola } from '../lib/pix'
import { brl, waLink } from '../lib/wa'
import { Icon } from '../components/Icon'
import { Aviso, Carregando, Cartao, Casca, dataBR, montar } from './Casca'

const motivos: Record<string, { tipo: 'erro' | 'info'; texto: string }> = {
  'fim-teste': { tipo: 'info', texto: `Seu teste grátis de ${appFinancas.diasTeste} dias acabou. Pra continuar usando o ${appFinancas.nome}, faça o Pix abaixo.` },
  bloqueado: { tipo: 'erro', texto: 'Seu acesso ao app está pausado. Chame no WhatsApp pra resolver.' },
  offline: { tipo: 'info', texto: 'Precisa de internet uma vez pra conferir seu acesso. Conecte e abra o app de novo.' },
  'sem-banco': { tipo: 'info', texto: textos.semBanco },
}

function Status({ a }: { a: Acesso }) {
  if (a.plano === 'pago')
    return (
      <>
        <p className="rotulo text-[#7ff0bf]">ACESSO VITALÍCIO</p>
        <p className="mt-2 text-2xl font-extrabold text-white">O app é seu pra sempre ✦</p>
        {a.pagoEm && <p className="mt-1 text-sm text-cinza">Pagamento confirmado em {dataBR(a.pagoEm)}.</p>}
      </>
    )
  if (a.plano === 'cortesia')
    return (
      <>
        <p className="rotulo text-[#7ff0bf]">ACESSO DE CORTESIA</p>
        <p className="mt-2 text-2xl font-extrabold text-white">Você ganhou acesso liberado ✦</p>
        <p className="mt-1 text-sm text-cinza">Presente da EBM. Aproveite!</p>
      </>
    )
  if (a.plano === 'bloqueado')
    return (
      <>
        <p className="rotulo text-[#ff9aab]">ACESSO PAUSADO</p>
        <p className="mt-2 text-2xl font-extrabold text-white">Chame no WhatsApp pra liberar</p>
      </>
    )
  if (a.acesso)
    return (
      <>
        <p className="rotulo">TESTE GRÁTIS</p>
        <p className="mt-2 text-2xl font-extrabold text-white">
          {a.diasRestantes === 1 ? 'Falta 1 dia' : `Faltam ${a.diasRestantes} dias`}
        </p>
        <p className="mt-1 text-sm text-cinza">Seu teste vai até {dataBR(a.testeAte)}.</p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-line" aria-hidden="true">
          <div className="h-full rounded-full bg-roxo" style={{ width: `${Math.max(4, (a.diasRestantes / appFinancas.diasTeste) * 100)}%` }} />
        </div>
      </>
    )
  return (
    <>
      <p className="rotulo text-[#ffb36b]">TESTE ENCERRADO</p>
      <p className="mt-2 text-2xl font-extrabold text-white">Seu teste grátis acabou</p>
      <p className="mt-1 text-sm text-cinza">Terminou em {dataBR(a.testeAte)}. Seus gastos continuam salvos no seu celular.</p>
    </>
  )
}

function Pagamento({ a, b, aoAvisar }: { a: Acesso; b: Backend; aoAvisar: () => void }) {
  const [qr, setQr] = useState('')
  const [copiado, setCopiado] = useState(false)
  const codigo = pix.chave ? pixCopiaECola({ chave: pix.chave, nome: pix.nome, cidade: pix.cidade, valor: appFinancas.preco, identificador: 'EBMGASTOS' }) : ''

  useEffect(() => {
    if (!codigo) return
    import('qrcode').then((q) => q.toString(codigo, { type: 'svg', margin: 1, errorCorrectionLevel: 'M', color: { dark: '#08080a', light: '#ffffff' } }).then(setQr))
  }, [codigo])

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(codigo)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2500)
    } catch {
      /* navegador sem permissão: o código continua visível pra copiar na mão */
    }
  }

  const avisar = () => {
    b.avisarPix().then(aoAvisar).catch(() => {})
  }

  return (
    <Cartao className="mt-5">
      <p className="rotulo">GARANTA PRA SEMPRE</p>
      <h2 className="display mt-2 text-[2.2rem] leading-[0.95]">
        {brl(appFinancas.preco)} <span className="text-roxo-claro">NO PIX</span>
      </h2>
      <p className="mt-2 text-cinza">Uma vez só, sem mensalidade. O {appFinancas.nome} fica liberado na sua conta pra sempre.</p>

      {codigo ? (
        <>
          <ol className="mt-5 space-y-2 text-sm text-texto">
            <li>1. Abra o app do seu banco e escolha Pix → Pagar com QR Code ou Copia e Cola.</li>
            <li>2. Pague {brl(appFinancas.preco)}.</li>
            <li>3. Toque em "Já paguei" e mande o comprovante no WhatsApp.</li>
          </ol>
          {qr && <div className="mx-auto mt-5 w-52 overflow-hidden rounded-2xl bg-white p-2" role="img" aria-label="QR Code do Pix" dangerouslySetInnerHTML={{ __html: qr }} />}
          <label htmlFor="pix-codigo" className="mt-5 block text-sm font-bold text-white">
            Pix copia e cola
          </label>
          <div className="mt-1.5 flex gap-2">
            <input id="pix-codigo" readOnly value={codigo} onFocus={(e) => e.target.select()} className="min-w-0 flex-1 rounded-xl border border-line bg-ink px-3 py-3 font-mono text-xs text-white" />
            <button type="button" onClick={copiar} className="btn btn-ghost !min-h-0 shrink-0 !px-4 text-sm">
              {copiado ? 'Copiado!' : 'Copiar'}
            </button>
          </div>
        </>
      ) : (
        <p className="mt-5 text-sm text-texto">Toque no botão abaixo e eu te passo a chave Pix no WhatsApp.</p>
      )}

      {a.pixAvisadoEm && (
        <div className="mt-5">
          <Aviso tipo="ok">Você avisou do pagamento em {dataBR(a.pixAvisadoEm)}. Assim que eu conferir o Pix, o acesso fica liberado pra sempre (em até 24h).</Aviso>
        </div>
      )}
      <a
        href={waLink(codigo ? textos.mensagemPix(a.email) : `Oi, Eduardo! Quero pagar o ${appFinancas.nome} (${brl(appFinancas.preco)}). Meu e-mail de login é ${a.email}.`)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={codigo ? avisar : undefined}
        className="btn btn-primary mt-5 w-full"
      >
        <Icon name="chat" className="size-5" /> {codigo ? 'Já paguei: mandar comprovante' : 'Pedir a chave Pix no WhatsApp'}
      </a>
    </Cartao>
  )
}

function Conta() {
  const params = new URLSearchParams(location.search)
  const motivo = motivos[params.get('motivo') || '']
  const [b, setB] = useState<Backend | null>(null)
  const [a, setA] = useState<Acesso | null>(null)
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(true)

  const carregar = async (be: Backend) => {
    try {
      const r = await be.meuAcesso()
      if (!r) return location.replace('/entrar/?volta=/conta/')
      setA(r)
    } catch (e) {
      setErro(erroAmigavel(e))
    }
    setCarregando(false)
  }

  useEffect(() => {
    backend().then((be) => {
      setB(be)
      if (!be.configurado) return setCarregando(false)
      carregar(be)
    })
  }, [])

  if (carregando) return <Casca><Carregando /></Casca>

  if (!bancoConfigurado || !b?.configurado) {
    return (
      <Casca>
        <h1 className="display text-4xl">MINHA CONTA</h1>
        <div className="mt-6">
          <Aviso tipo="info">{textos.semBanco}</Aviso>
        </div>
      </Casca>
    )
  }

  if (!a) {
    return (
      <Casca>
        <h1 className="display text-4xl">MINHA CONTA</h1>
        <div className="mt-6 space-y-4">
          <Aviso>{erro || 'Não deu pra carregar sua conta.'}</Aviso>
          <button type="button" className="btn btn-ghost w-full" onClick={() => location.reload()}>
            Tentar de novo
          </button>
        </div>
      </Casca>
    )
  }

  const precisaPagar = a.plano === 'teste'
  return (
    <Casca>
      <p className="rotulo mb-3">MINHA CONTA</p>
      <h1 className="display text-[clamp(2.2rem,9vw,3.2rem)]">OI{a.nome ? `, ${a.nome.split(' ')[0].toUpperCase()}` : ''}!</h1>
      <p className="mt-2 break-all text-sm text-cinza">{a.email}</p>

      <div className="mt-6 space-y-3">
        {params.get('senha') === 'ok' && <Aviso tipo="ok">Senha nova salva.</Aviso>}
        {motivo && !(params.get('motivo') === 'fim-teste' && a.acesso) && <Aviso tipo={motivo.tipo}>{motivo.texto}</Aviso>}
      </div>

      <Cartao className="mt-5">
        <p className="mb-4 flex items-center gap-3 text-lg font-extrabold text-white">
          <img src="/app/icons/icon-192.png" alt="" width={40} height={40} className="size-10 rounded-xl" /> {appFinancas.nome}
        </p>
        <Status a={a} />
        {a.acesso ? (
          <a href="/app/" className="btn btn-primary mt-6 w-full">
            {appFinancas.botaoAbrir} <Icon name="arrow" className="size-5" />
          </a>
        ) : (
          a.plano === 'bloqueado' && (
            <a href={waLink(`Oi, Eduardo! Meu acesso ao ${appFinancas.nome} está pausado. Meu e-mail é ${a.email}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 w-full">
              <Icon name="chat" className="size-5" /> Chamar no WhatsApp
            </a>
          )
        )}
        {a.acesso && <p className="mt-3 text-center text-xs text-cinza">Dica: no app, use "Adicionar à tela inicial" do navegador pra ele ficar como um app no celular.</p>}
      </Cartao>

      {precisaPagar && <Pagamento a={a} b={b} aoAvisar={() => carregar(b)} />}

      <div className="mt-8 flex flex-col gap-3">
        {a.admin && (
          <a href="/admin/" className="btn btn-ghost w-full">
            <Icon name="profile" className="size-5" /> Painel do admin
          </a>
        )}
        <button
          type="button"
          className="btn btn-ghost w-full"
          onClick={async () => {
            await b.sair()
            location.replace('/')
          }}
        >
          Sair da conta
        </button>
        <button
          type="button"
          className="min-h-11 text-sm font-bold text-cinza hover:text-[#ffc2cc] hover:underline"
          onClick={async () => {
            if (!confirm(`Apagar sua conta de vez? Você perde o acesso ao ${appFinancas.nome}${a.plano === 'pago' ? ', inclusive o que já pagou' : ''}. Não dá pra desfazer.`)) return
            try {
              await b.apagarConta()
              location.replace('/')
            } catch (e) {
              setErro(erroAmigavel(e))
            }
          }}
        >
          Apagar minha conta
        </button>
        {erro && <Aviso>{erro}</Aviso>}
      </div>
    </Casca>
  )
}

montar(<Conta />)
