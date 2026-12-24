/* As frentes da EBM. Pra tirar ou acrescentar uma, mexa só nesta lista. */
import type { IconName } from '../components/Icon'

export const areasSecao = { titulo: 'O QUE EU **FAÇO**' }

/** Aparecem em dois lugares: nos botões da capa (quem + dica) e nos cards com arte logo abaixo (titulo + texto).
    aba: abre essa aba na seção de serviços. */
export type Area = { icon: IconName; quem: string; dica: string; arte: string; titulo: string; texto: string; href: string; aba?: string; acao: string }
export const areas: Area[] = [
  { icon: 'story', quem: 'Tenho uma loja', dica: 'Posts, vídeos, logo e site', arte: 'loja', titulo: 'Divulgar minha loja', texto: 'Posts, vídeos, logo, cardápio e site pro seu negócio aparecer.', href: '#nichos', acao: 'Ver no meu ramo' },
  { icon: 'grad', quem: 'Sou estudante', dica: 'TCC, ABNT e slides', arte: 'abnt', titulo: 'Entregar um trabalho', texto: 'ABNT, TCC, slides, relatório e revisão pra escola e faculdade.', href: '/estudantes/', acao: 'Sou estudante' },
  { icon: 'doc', quem: 'Preciso de currículo', dica: 'E LinkedIn arrumado', arte: 'curriculo', titulo: 'Arrumar meu currículo', texto: 'Currículo profissional e LinkedIn pra você ser encontrado.', href: '#servicos', aba: 'carreira', acao: 'Ver currículo' },
  { icon: 'briefcase', quem: 'Tenho uma empresa', dica: 'Sistema pra equipe', arte: 'sistema', titulo: 'Organizar minha empresa', texto: 'Chat, tarefas e avisos da equipe num sistema com a sua marca.', href: '/connect/', acao: 'Ver o sistema' },
  { icon: 'chart', quem: 'Quero economizar', dica: 'App de gastos', arte: 'app', titulo: 'Cuidar do meu dinheiro', texto: 'App pra anotar gastos e saber quanto dá pra gastar hoje.', href: '#app', acao: 'Ver o app' },
]

/* ---------- página /estudantes/ ---------- */
export const estudantes = {
  rotulo: 'PRA ESCOLA E FACULDADE',
  titulo: 'SEU TRABALHO **PRONTO PRA ENTREGAR**',
  sub: 'Você traz o conteúdo. Eu organizo, formato nas normas e deixo bonito: ABNT, TCC, slides, relatório e revisão. Formatação a partir de R$ 24.',
  botao: 'Mandar meu trabalho',
  mensagem: 'Oi, Eduardo! Sou estudante e quero um orçamento.\n\nO que eu preciso: \nCurso ou série: \nData da entrega: ',
  garantias: ['Resposta em até 1h, das 6h às 22h', 'Ajusto até você aprovar', 'Sigilo total'],
  passos: [
    { titulo: 'Manda o arquivo', texto: 'O que você já escreveu, as instruções do professor e a data da entrega.' },
    { titulo: 'Recebe o orçamento', texto: 'Falo o valor e o prazo antes de começar. Sem surpresa.' },
    { titulo: 'Faz o Pix de 50%', texto: 'O trabalho começa na hora. O resto você paga na entrega.' },
    { titulo: 'Recebe pronto', texto: 'No Word ou PowerPoint, editável. Se o professor pedir ajuste de formatação, eu mexo.' },
  ],
  duvidas: [
    { p: 'Quanto custa?', r: 'Formatação ABNT e relatório começam em R$ 24, e slides em R$ 40. O valor final depende do tamanho e do prazo. Você manda o arquivo e eu falo o preço antes de começar.' },
    { p: 'Você escreve o trabalho por mim?', r: 'Não. As ideias e o conteúdo são seus. Eu organizo, formato, reviso o texto e monto a apresentação.' },
    { p: 'Por que os slides têm pouco texto?', r: 'Porque muito professor desconta nota de quem lê o slide. Deixo só o essencial, em letra grande, pra você explicar com a sua fala. Se o seu professor pedir mais texto, eu faço com mais.' },
    { p: 'Minha faculdade tem um modelo próprio. Dá certo?', r: 'Dá. Manda o manual ou um arquivo de exemplo que eu sigo o padrão dela.' },
    { p: 'Meu prazo está apertado. O que eu faço?', r: 'Chama agora e fala a data. Se der tempo de fazer bem feito, eu confirmo na hora. Se não der, eu falo a verdade.' },
    { p: 'Alguém vai ficar sabendo?', r: 'Não. Seu nome, o da faculdade e o do professor não aparecem em lugar nenhum, nem no portfólio.' },
  ],
}
