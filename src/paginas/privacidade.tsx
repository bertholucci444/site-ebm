import { appFinancas, contato } from '../data/site'
import { Casca, montar } from './Casca'

const itens = [
  { t: 'Pedido de orçamento', x: 'O carrinho fica salvo só no seu navegador. Nada é enviado pra mim até você tocar em "Finalizar no WhatsApp" e mandar a mensagem.' },
  { t: 'WhatsApp', x: 'Quando você me chama, recebo o que você escrever e o seu número. Uso pra responder e fazer o serviço. A conversa também segue as regras do próprio WhatsApp.' },
  { t: 'Conta do app', x: `Pra usar o ${appFinancas.nome}, guardo seu nome, seu e-mail, a data do cadastro e a situação do seu acesso (teste, pago ou cortesia). A senha fica criptografada: eu não consigo ver.` },
  { t: 'Seus gastos', x: `O que você anota no ${appFinancas.nome} fica no seu aparelho. Eu não recebo e não vejo esses dados. Se você limpar os dados do navegador, eles são apagados.` },
  { t: 'Pagamento', x: 'O pagamento é por Pix, direto no app do seu banco. O site não pede nem guarda dados de cartão ou de conta.' },
  { t: 'Quem mais participa', x: 'O site fica hospedado na Vercel, e o login, quando ligado, usa o Supabase. A página do guia busca fontes no Google Fonts. Não vendo nem passo seus dados pra ninguém e não uso rastreadores de anúncio.' },
  { t: 'Seus direitos', x: 'Você pode pedir pra ver, corrigir ou apagar seus dados quando quiser. É só me chamar no WhatsApp ou mandar um e-mail.' },
]

montar(
  <Casca largura="max-w-2xl">
    <h1 className="display text-[clamp(2.2rem,9vw,3.4rem)]">Privacidade</h1>
    <p className="mt-4 text-lg text-texto">O que o site guarda, por que guarda e como apagar. Sem letra miúda.</p>
    <dl className="mt-8 space-y-6">
      {itens.map((i) => (
        <div key={i.t}>
          <dt className="font-extrabold text-white">{i.t}</dt>
          <dd className="mt-1 leading-relaxed text-cinza">{i.x}</dd>
        </div>
      ))}
    </dl>
    <p className="mt-8 text-texto">
      Responsável: Eduardo, EBM Marketing, {contato.cidade}.{' '}
      <a href={`mailto:${contato.email}`} className="font-bold text-roxo-claro hover:underline">{contato.email}</a>
    </p>
    <p className="mt-2 text-sm text-cinza">Atualizado em dezembro de 2026.</p>
  </Casca>,
)
