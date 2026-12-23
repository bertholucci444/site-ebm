/* ==========================================================================
   CONTEÚDO DO SITE · EBM MARKETING
   --------------------------------------------------------------------------
   Este é o ÚNICO arquivo que você precisa mexer para trocar textos e preços.
   - Preços: estão ESCONDIDOS no site (mostrarPrecos = false, logo abaixo).
     Para voltar a mostrar, troque para true. Os valores continuam guardados em `price`.
   - Preço: troque o número em `price` (ex.: price: 25). Use null para "Sob consulta".
   - Palavra em roxo nos títulos: coloque entre **asteriscos duplos**.
   - Salve o arquivo e o site atualiza sozinho (no `npm run dev`).
   ========================================================================== */

import type { IconName } from '../components/Icon'

/** false = o site não mostra nenhum valor (preços, "avulso sairia" e economia dos pacotes). */
export const mostrarPrecos = false

export const contato = {
  whatsapp: '5519998733599', // só números, com 55 + DDD
  whatsappVisivel: '(19) 99873-3599',
  instagram: '@ebm.marketing_',
  instagramUrl: 'https://instagram.com/ebm.marketing_',
  email: 'ebm.service44@gmail.com',
  cidade: 'São João da Boa Vista (SP)',
  atendimento: 'Atendimento 100% online para todo o Brasil.',
}

export const mensagens = {
  geral: 'Oi, Eduardo! Vi no site e quero um orçamento.',
  servico: (nome: string) => `Oi, Eduardo! Vi no site e quero um orçamento de: ${nome}`,
  academico: (nome: string) => `Oi, Eduardo! Vi no site e quero um orçamento de: ${nome}.`,
}

/** Regra de pagamento: aparece nos serviços, no carrinho, no passo a passo e no FAQ. */
/** Bloco de destaque do pagamento */
export const pagamento = {
  rotulo: 'PAGAMENTO',
  titulo: 'A PRODUÇÃO SÓ COMEÇA COM **50% NO PIX**',
  passos: [
    { pct: '50%', quando: 'Pra começar', texto: 'Você faz o Pix da entrada e a produção entra na fila na hora.' },
    { pct: '50%', quando: 'Na entrega', texto: 'Recebe a arte, ajusta até aprovar e paga o restante no Pix.' },
  ],
  nota: 'Pagamento só via Pix. Se desistir depois da entrada, o valor vira crédito pra outro serviço.',
}

export const regraPagamento = 'A produção só começa após o Pix de 50% do valor. O restante, na entrega.'

/** Textos do carrinho e da mensagem que vai pro WhatsApp */
export const carrinho = {
  titulo: 'Seu pedido',
  vazio: 'Seu carrinho está vazio. Escolha os serviços e pacotes que você quer e eles aparecem aqui.',
  botaoFinalizar: 'Finalizar no WhatsApp',
  aberturaMensagem: 'Oi, Eduardo! Montei meu pedido pelo site:',
  fechamentoMensagem: 'Estou ciente de que a produção começa após o Pix de 50% do valor.',
}

export const hero = {
  rotulo: 'EBM MARKETING · SÃO JOÃO DA BOA VISTA',
  tituloLinha1: 'SUA LOJA',
  tituloLinha2Antes: 'EM',
  tituloDestaque: 'ÓRBITA.',
  subtitulo:
    'Posts, logo, cardápio e site com qualidade de agência e preço de quem tá começando junto com você. Manda a ideia no WhatsApp e recebe pronto pra postar.',
  botaoPrincipal: 'Pedir orçamento no WhatsApp',
  botaoSecundario: 'Ver o que eu faço',
  garantias: ['Resposta em até 24h', 'Posts em até 3 dias úteis', 'Ajusto até você aprovar'],
}

export const marquee = [
  'POSTS', 'STORIES', 'REELS INFORMATIVOS', 'CARROSSEL', 'LOGO', 'PERFIL ARRUMADO', 'BANNERS', 'PANFLETOS',
  'CARDÁPIOS', 'CONVITES', 'FOTOS DE PRODUTO', 'SLIDES', 'PLACAS NFC',
  'TCC', 'RELATÓRIOS', 'ARTIGOS', 'ABNT', 'APP DE FINANÇAS', 'SISTEMA PRA EMPRESAS',
]

export type Servico = { nome: string; descricao: string; /** 'A partir de', mostrado sempre (mesmo com mostrarPrecos = false) */ aPartir?: string; medida?: string; /** arte de fundo do card: public/img/cards/NOME.webp */ arte?: string; price: number | null; icon: IconName }
/**
 * subtitulo / aviso: textos opcionais que aparecem só na aba do grupo.
 * semPreco: o grupo nunca mostra preço, mesmo com mostrarPrecos = true.
 * botaoWhats / mensagem: texto do botão de WhatsApp e mensagem própria do grupo (opcionais).
 */
export type GrupoServicos = {
  id: string
  titulo: string
  itens: Servico[]
  subtitulo?: string
  aviso?: string
  semPreco?: boolean
  botaoWhats?: string
  mensagem?: (nome: string) => string
}

export const servicosSecao = {
  titulo: 'TUDO QUE SUA LOJA PRECISA PRA **APARECER**',
  subtitulo: 'Toque no + pra montar seu pedido e mande tudo pronto pelo WhatsApp.',
  /** usado só quando mostrarPrecos = true */
  subtituloComPrecos: 'Preços de lançamento. A produção só começa depois do Pix de 50% do valor. O restante, na entrega.',
}

export const servicos: GrupoServicos[] = [
  {
    id: 'instagram',
    titulo: 'Instagram',
    itens: [
      { nome: 'Story', descricao: '1 arte vertical pra aparecer pros seus seguidores', price: 15, icon: 'story' },
      { nome: 'Post no feed', descricao: '1 imagem que fica fixa no seu perfil', price: 20, icon: 'post' },
      { nome: 'Post de arrastar pro lado', descricao: 'Até 3 imagens no mesmo post', price: 30, icon: 'carousel' },
      { nome: 'Reels informativo', descricao: 'Vídeo curto que explica, ensina ou mostra seu produto e serviço', price: null, icon: 'reel' },
      { nome: 'Arte de promoção', descricao: 'Post ou story pra divulgar uma oferta', price: 15, icon: 'tag' },
      { nome: 'Foto de produto melhorada', descricao: 'Fundo limpo, mais luz e cor (por foto)', price: 15, icon: 'camera' },
      { nome: 'Perfil arrumado', descricao: 'Foto de perfil, bio e capinhas dos destaques', price: 50, icon: 'profile' },
    ],
  },
  {
    id: 'marca',
    titulo: 'Sua marca e sua loja',
    itens: [
      { nome: 'Logo e cores da marca', descricao: 'Logo simples + as cores que vão te representar', price: 40, icon: 'pen' },
      { nome: 'Banner pra site ou WhatsApp', descricao: '1 imagem de divulgação', price: 20, icon: 'banner' },
      { nome: 'Panfleto', descricao: 'Pra imprimir ou mandar no WhatsApp', price: 30, icon: 'flyer' },
      { nome: 'Cardápio', descricao: 'Até 2 páginas', price: 40, icon: 'menu' },
      { nome: 'Foto pra Mercado Livre e Shopee', descricao: 'Fundo branco no padrão dos sites (por foto)', price: 8, icon: 'bag' },
      { nome: 'Produto em cenário', descricao: 'Seu produto montado num ambiente bonito', price: 25, icon: 'cube' },
      { nome: 'Site de uma página', descricao: 'Página com seus produtos, contatos e botão do WhatsApp', price: null, icon: 'site' },
      { nome: 'Análise de mercado', descricao: 'Concorrentes, público e oportunidades pra sua loja crescer', price: null, icon: 'chart' },
      { nome: 'Cartão de visita', descricao: 'Frente e verso, pronto pra gráfica', price: null, icon: 'card' },
      { nome: 'Placa NFC', descricao: 'O cliente encosta o celular e cai no seu Instagram, WhatsApp ou avaliação do Google', price: null, icon: 'nfc' },
    ],
  },
  {
    id: 'outros',
    titulo: 'Convites e outros',
    itens: [
      { nome: 'Convite de aniversário', descricao: 'Digital, pra mandar no WhatsApp', price: 15, icon: 'gift' },
      { nome: 'Convite de chá ou casamento', descricao: 'Digital, com mais detalhes', price: 40, icon: 'heart' },
      { nome: 'Capa de vídeo do YouTube', descricao: 'A imagem que aparece antes do play', price: 20, icon: 'play' },
      { nome: 'Banner de canal', descricao: 'Topo do YouTube ou da Twitch', price: 30, icon: 'channel' },
      { nome: 'Capa de LinkedIn', descricao: 'Personalizada', price: 15, icon: 'briefcase' },
      { nome: 'Escudo de time', descricao: 'Logo pro seu time ou clã', price: 35, icon: 'shield' },
    ],
  },
  {
    id: 'academico',
    titulo: 'Trabalhos acadêmicos',
    subtitulo: 'Você traz o conteúdo, eu deixo organizado, bonito e dentro das normas.',
    aviso: 'O valor final depende do tamanho e do prazo, e eu confirmo antes de começar. Trabalho feito a partir do seu conteúdo e das suas ideias. Seus dados e o nome do professor ficam em sigilo.',
    semPreco: true,
    botaoWhats: 'Pedir orçamento',
    mensagem: mensagens.academico,
    itens: [
      { nome: 'Slides de apresentação', arte: 'slides', aPartir: 'R$ 40', medida: 'até 10 slides', descricao: 'Até 10 telas com pouco texto e letra grande, prontas pra apresentar', price: null, icon: 'slides' },
      { nome: 'Formatação ABNT', arte: 'abnt', aPartir: 'R$ 24', medida: 'até 10 páginas', descricao: 'Seu trabalho nas normas: capa, sumário, citações e referências', price: null, icon: 'doc' },
      { nome: 'Formatação de TCC', arte: 'tcc', aPartir: 'R$ 96', medida: 'até 40 páginas', descricao: 'TCC completo nas normas ABNT, do jeito que a banca pede', price: null, icon: 'grad' },
      { nome: 'Relatório', arte: 'relatorio', aPartir: 'R$ 24', medida: 'até 10 páginas', descricao: 'Seu relatório (de estágio, de aula prática ou técnico) organizado, formatado e com gráficos e tabelas bonitos', price: null, icon: 'chart' },
      { nome: 'Artigo científico', arte: 'artigo', aPartir: 'R$ 36', medida: 'até 15 páginas', descricao: 'Estrutura e formatação do seu artigo no modelo da revista ou da faculdade', price: null, icon: 'flyer' },
      { nome: 'Revisão de texto', arte: 'revisao', aPartir: 'R$ 8', medida: 'por lauda (1.800 caracteres)', descricao: 'Ortografia, gramática e clareza, sem mudar as suas ideias', price: null, icon: 'pen' },
      { nome: 'Resumo e mapa mental', arte: 'mapa', aPartir: 'R$ 20', medida: '1 página', descricao: 'Seu material transformado em resumo visual ou mapa mental pra estudar', price: null, icon: 'book' },
      { nome: 'Fluxograma ou organograma', arte: 'fluxo', aPartir: 'R$ 20', medida: '1 página', descricao: 'Seu processo desenhado de forma clara', price: null, icon: 'flow' },
      { nome: 'Banner ou pôster acadêmico', arte: 'banner', aPartir: 'R$ 48', medida: 'só a arte, sem impressão', descricao: 'Pôster de apresentação em evento ou feira, pronto pra imprimir', price: null, icon: 'banner' },
    ],
  },
]

/** price/avulso: use null quando o valor ainda não foi definido (aparece "Sob consulta" se os preços estiverem visíveis). */
/** Ordem importa: os 3 primeiros aparecem direto, os outros no botão "Ver os pacotes". Separe o que inclui com " + ". */
export type Pacote = { nome: string; categoria: string; inclui: string; price: number | null; avulso: number | null; destaque?: boolean }

export const pacotesSecao = { titulo: 'PACOTES QUE **SAEM MAIS BARATO**', rotulo: 'PACOTES', sub: 'Tudo junto sai por menos do que pedir separado.' }

export const pacotes: Pacote[] = [
  { nome: '8 posts + 8 stories', categoria: 'Instagram', inclui: '8 posts no feed + 8 stories + seu perfil ativo o mês todo', price: 160, avulso: 280, destaque: true },
  { nome: 'Kit loja nova', categoria: 'Marca', inclui: 'Logo + perfil arrumado + 6 posts', price: 120, avulso: 210 },
  { nome: 'Loja na internet', categoria: 'Site', inclui: 'Site de uma página + logo + banner de divulgação', price: null, avulso: null },
  { nome: 'Pacote 8 posts', categoria: 'Instagram', inclui: '8 posts no mês, somando até 12 imagens', price: 100, avulso: 160 },
  { nome: 'Instagram turbinado', categoria: 'Instagram', inclui: '12 posts + 12 stories + 2 reels informativos no mês', price: null, avulso: null },
  { nome: 'Identidade completa', categoria: 'Marca', inclui: 'Logo + cores e fontes da marca + cartão de visita + capinhas dos destaques', price: null, avulso: null },
  { nome: 'Promoção que vende', categoria: 'Divulgação', inclui: '3 posts + 5 stories + 1 banner pro WhatsApp, tudo da mesma campanha', price: null, avulso: null },
  { nome: 'Apresentação profissional', categoria: 'Slides', inclui: 'Slides de até 15 telas + capa + 1 fluxograma do seu processo', price: null, avulso: null },
  { nome: 'Raio-X do mercado', categoria: 'Estratégia', inclui: 'Análise de mercado + plano com 10 ideias de post pra sua loja', price: null, avulso: null },
]

export const filtrosPortfolio = ['Posts e carrosséis', 'Marca e impressos', 'Propostas de perfil'] as const
export type FiltroPortfolio = (typeof filtrosPortfolio)[number]

/** `arquivo` = nome do arquivo em assets/portfolio, sem o .webp. Largura/altura = tamanho original. */
export type Trabalho = { arquivo: string; titulo: string; filtro: FiltroPortfolio; w: number; h: number }

export const portfolioSecao = { titulo: 'EXEMPLOS DO QUE A EBM **ENTREGA**', rotulo: 'PORTFÓLIO', sub: 'Toque em uma arte pra ver de perto.' }

/**
 * Seus trabalhos (aparecem na ordem desta lista).
 * Pra adicionar: coloque a imagem em assets/portfolio, rode `python3 scripts/optimize-images.py`
 * e adicione uma linha assim (largura e altura = tamanho original da imagem):
 * { arquivo: 'post-minha-loja', titulo: 'Post · Minha loja', filtro: 'Posts e carrosséis', w: 1080, h: 1350 },
 */
export const portfolio: Trabalho[] = [
  { arquivo: 'placa-nfc', titulo: 'Placa NFC de avaliação', filtro: 'Posts e carrosséis', w: 1080, h: 1350 },
  { arquivo: 'invisivel', titulo: 'Seu negócio não é feio, é invisível', filtro: 'Posts e carrosséis', w: 1080, h: 1350 },
  { arquivo: 'multidao', titulo: 'Quando a loja some na multidão', filtro: 'Posts e carrosséis', w: 1080, h: 1350 },
  { arquivo: 'protesto', titulo: 'Não é falta de cliente', filtro: 'Posts e carrosséis', w: 1080, h: 1350 },
  { arquivo: 'ciclo', titulo: 'Saia do ciclo', filtro: 'Posts e carrosséis', w: 1080, h: 1350 },
  { arquivo: 'arvore', titulo: 'Divulgar ou não divulgar', filtro: 'Posts e carrosséis', w: 1080, h: 1350 },
  { arquivo: 'placa-como-funciona', titulo: 'Placa NFC: como funciona', filtro: 'Posts e carrosséis', w: 1080, h: 1350 },
  { arquivo: 'orbita', titulo: 'Quem divulga entra em órbita', filtro: 'Posts e carrosséis', w: 1080, h: 1350 },
  { arquivo: 'nao-ve', titulo: 'Cliente não compra o que não vê', filtro: 'Posts e carrosséis', w: 1080, h: 1350 },
  { arquivo: 'tres-sinais', titulo: '3 sinais que o perfil perde cliente', filtro: 'Posts e carrosséis', w: 1080, h: 1350 },
  { arquivo: 'tres-coisas', titulo: '3 coisas pra fazer hoje', filtro: 'Posts e carrosséis', w: 1080, h: 1350 },
  { arquivo: 'celular', titulo: 'O cliente decide no celular', filtro: 'Posts e carrosséis', w: 1080, h: 1350 },
  { arquivo: 'logo-escura', titulo: 'Logo, versão escura', filtro: 'Marca e impressos', w: 1080, h: 1080 },
  { arquivo: 'logo-clara', titulo: 'Logo, versão clara', filtro: 'Marca e impressos', w: 1080, h: 1080 },
  { arquivo: 'banner', titulo: 'Banner pra site e redes', filtro: 'Marca e impressos', w: 1584, h: 396 },
  { arquivo: 'foto-perfil', titulo: 'Foto de perfil', filtro: 'Propostas de perfil', w: 1080, h: 1080 },
  { arquivo: 'destaques', titulo: 'Capas dos destaques', filtro: 'Propostas de perfil', w: 1080, h: 720 },
]

/* ==========================================================================
   APP DE FINANÇAS · EBM GASTOS
   ========================================================================== */

export const appFinancas = {
  nome: 'EBM Gastos',
  rotulo: 'APP DE FINANÇAS',
  titulo: 'CADA REAL ANOTADO **EM SEGUNDOS**',
  subtitulo: 'O EBM Gastos é o app pra você saber pra onde vai o seu dinheiro. Até o sorvete de R$ 2. Digita o valor, toca na categoria e pronto.',
  diasTeste: 14,
  preco: 30,
  /** mostra o preço do app mesmo com mostrarPrecos = false */
  mostrarPreco: true,
  recursos: [
    { icon: 'tag', titulo: 'Anota em 2 toques', texto: 'Teclado de números e categorias coloridas: o gasto fica salvo na hora.' },
    { icon: 'chart', titulo: 'Relatórios que ensinam', texto: 'Depois de alguns dias, o app mostra onde dá pra economizar, com os seus números.' },
    { icon: 'flyer', titulo: 'Entradas e o que sobrou', texto: 'Salário, hora extra e bico de um lado, gastos do outro. Você vê quanto sobrou no mês.' },
    { icon: 'menu', titulo: 'Histórico com filtros', texto: 'Filtre por período, categoria e forma de pagamento: dinheiro, Pix, débito ou crédito.' },
    { icon: 'nfc', titulo: 'Contas com alarme', texto: 'Cadastre as contas fixas e o orçamento do mês. O app te lembra antes de vencer.' },
    { icon: 'cube', titulo: 'Funciona sem internet', texto: 'Instala no celular como um app e os dados ficam salvos no seu aparelho.' },
  ] as { icon: IconName; titulo: string; texto: string }[],
  botaoTeste: 'Testar 14 dias grátis',
  botaoAbrir: 'Abrir o EBM Gastos',
  botaoConta: 'Já tenho conta',
}

/**
 * Pix para o pagamento do app. Preencha a sua chave (CPF, CNPJ, e-mail, celular com +55 ou aleatória).
 * Enquanto `chave` estiver vazia, a página da conta manda a pessoa pedir a chave no WhatsApp.
 * nome: até 25 letras, sem acento. cidade: até 15 letras, sem acento.
 */
export const pix = {
  chave: '',
  nome: 'EBM MARKETING',
  cidade: 'SAO JOAO DA BOA',
}

/** Textos do login e da conta */
export const conta = {
  avisoPrivacidade: 'Seu e-mail é usado só pra login e avisos do app. Não envio propaganda nem passo pra ninguém.',
  semBanco: 'O login está sendo ligado. Volte em breve ou chame no WhatsApp.',
  mensagemPix: (email: string) => `Oi, Eduardo! Fiz o Pix de R$ 30 do EBM Gastos. Meu e-mail de login é ${email}. Segue o comprovante:`,
}

/** Chamada pro guia (/guia/) que fica embaixo dos serviços */
export const guiaChamada = {
  titulo: 'Não sabe o que pedir? Monte sua arte',
  texto: 'Escolha a peça e o estilo e veja uma prévia com cores e fontes que combinam.',
}

export const comoFuncionaSecao = { titulo: 'COMO **FUNCIONA**', rotulo: 'PASSO A PASSO' }

export const comoFunciona = [
  { titulo: 'Chama no WhatsApp.', texto: 'Me conta o que você precisa. Respondo em até 24h.' },
  { titulo: 'Manda as fotos e a ideia.', texto: 'Fotos dos produtos, logo (se tiver) e o que quer divulgar.' },
  { titulo: 'Recebe a arte.', texto: 'Posts e stories em até 3 dias úteis, com legenda pronta.' },
  { titulo: 'Ajusta até aprovar.', texto: 'Mexo quantas vezes precisar, sem custo, dentro da mesma ideia.' },
]

export const sobre = {
  rotulo: 'SOBRE',
  titulo: 'QUEM ESTÁ POR TRÁS DA **EBM**',
  texto:
    'Eu sou o Eduardo, de São João da Boa Vista. Criei a EBM pra resolver um problema que vejo todo dia: loja boa que ninguém vê na internet. Agência é cara, e fazer sozinho no improviso não vende. Aqui você tem arte com qualidade de agência, preço justo e atendimento direto comigo, sem enrolação.',
  palavras: ['Qualidade', 'Crescimento', 'Confiança'],
  /** Quando tiver a foto: coloque o arquivo em public/img/ (ex.: eduardo.webp) e escreva 'img/eduardo.webp' aqui. */
  foto: null as string | null,
}

export const faqSecao = { titulo: 'PERGUNTAS **FREQUENTES**', rotulo: 'DÚVIDAS' }

export const faq = [
  { p: 'Como funciona o pagamento?', r: 'Só via Pix. A produção só começa depois do Pix de 50% do valor. Os outros 50% você paga na entrega.' },
  { p: 'Quanto tempo demora?', r: 'Posts e stories ficam prontos em até 3 dias úteis. Site, análise de mercado e peças maiores têm o prazo combinado no orçamento.' },
  { p: 'E se eu não gostar?', r: 'Eu ajusto até você aprovar, sem custo, dentro da mesma ideia da peça.' },
  { p: 'Eu preciso mandar as fotos?', r: 'Sim, as fotos dos seus produtos ajudam muito. Eu trato, limpo e deixo bonitas.' },
  { p: 'Você posta no meu Instagram?', r: 'Posso agendar e postar pra você, com um custo extra. Me chama que eu passo o valor.' },
  { p: 'E se eu desistir depois de pagar a entrada?', r: 'Os 50% não se perdem: o valor fica como crédito pra você usar em outro serviço.' },
  { p: 'Recebo o arquivo editável?', r: 'Sim. Você recebe a arte final em alta qualidade e também o arquivo editável, sem custo extra.' },
  { p: 'A arte vem com legenda?', r: 'Sim, toda arte vai com uma sugestão de legenda pronta pra postar.' },
  { p: 'Como funciona o app EBM Gastos?', r: 'Você cria uma conta grátis e usa 14 dias sem pagar nada. Se gostar, paga R$ 30 no Pix uma vez só e o app fica liberado pra sempre, sem mensalidade.' },
  { p: 'Onde ficam os dados do app?', r: 'No seu próprio celular. O app funciona até sem internet e ninguém vê os seus gastos, nem eu. A conta serve só pra liberar o acesso.' },
  { p: 'Precisa ser de São João?', r: 'Não. O atendimento é 100% online, pra todo o Brasil.' },
  { p: 'Vocês fazem trabalhos acadêmicos?', r: 'Sim, a partir de R$ 24! Slides, relatórios, artigos, TCC, revisão, resumos e formatação ABNT. Você manda o seu conteúdo e as instruções do professor, e eu organizo, formato e deixo com cara de trabalho caprichado.' },
  { p: 'Meus dados ficam em sigilo?', r: 'Sempre. Nunca mostro seu nome, o da sua faculdade ou o do professor em nenhum lugar, nem no portfólio.' },
]

export const ctaFinal = {
  titulo: 'BORA COLOCAR SUA LOJA **EM ÓRBITA?**',
  texto: 'Chama no WhatsApp e recebe seu orçamento hoje.',
  botao: 'Chamar no WhatsApp',
}

/** #algo = seção da página principal · /algo/ = outra página */
export const menu = [
  { href: '#servicos', label: 'Marketing' },
  { href: '/estudantes/', label: 'Estudantes' },
  { href: '#sistemas', label: 'Sistemas' },
  { href: '#sobre', label: 'Sobre' },
]
