/* ==========================================================================
   GUIA "MONTE SUA ARTE"
   Ajuda o cliente a escolher a peça, o objetivo e o estilo, e mostra as fontes,
   as cores e o formato recomendados. Pode editar tudo aqui à vontade.
   As fontes são do Google Fonts (grátis). Para trocar uma fonte, troque o nome
   em `titulo`/`texto` e acrescente ela na lista `fontesGoogle` lá embaixo.
   ========================================================================== */

export type Peca = {
  id: string
  nome: string
  /** nome do serviço que vai para o carrinho */
  servico: string
  formato: string
  /** proporção largura/altura da prévia */
  ratio: number
  dica: string
}

export const pecas: Peca[] = [
  { id: 'post', nome: 'Post', servico: 'Post no feed', formato: '1080 × 1350 px (4:5)', ratio: 4 / 5, dica: 'Uma ideia por post. Título em até 6 palavras e a informação principal no centro.' },
  { id: 'stories', nome: 'Stories', servico: 'Story', formato: '1080 × 1920 px (9:16)', ratio: 9 / 16, dica: 'Deixe 250 px livres em cima e embaixo: é onde o Instagram coloca o nome e a caixa de resposta.' },
  { id: 'carrossel', nome: 'Carrossel', servico: 'Post de arrastar pro lado', formato: '1080 × 1350 px, até 10 telas', ratio: 4 / 5, dica: 'A primeira tela é a capa: ela precisa dar vontade de arrastar. A última pede a ação.' },
  { id: 'banner', nome: 'Banner', servico: 'Banner pra site ou WhatsApp', formato: '1920 × 600 px (site) ou 1080 × 1080 px (WhatsApp)', ratio: 16 / 6, dica: 'Pouco texto e letra grande: banner é lido em 2 segundos.' },
  { id: 'slide', nome: 'Slide', servico: 'Slides de apresentação', formato: '1920 × 1080 px (16:9)', ratio: 16 / 9, dica: 'Uma mensagem por tela e no máximo 3 tópicos. O resto você fala.' },
  { id: 'logo', nome: 'Logo', servico: 'Logo e cores da marca', formato: 'Vetor (SVG/PDF) + PNG com fundo transparente', ratio: 1, dica: 'Logo boa funciona pequena, em preto e branco e no fundo escuro e claro.' },
  { id: 'site', nome: 'Site', servico: 'Site de uma página', formato: '1440 px no computador e 375 px no celular', ratio: 16 / 10, dica: 'Pense no celular primeiro: a maioria vai chegar pelo link da bio.' },
  { id: 'cardapio', nome: 'Cardápio', servico: 'Cardápio', formato: 'A4 (21 × 29,7 cm) ou 1080 × 1920 px digital', ratio: 21 / 29.7, dica: 'Agrupe por categoria e destaque os 3 itens que mais vendem.' },
]

export type Objetivo = { id: string; nome: string; exemploTitulo: string; exemploTexto: string; dica: string }

export const objetivos: Objetivo[] = [
  { id: 'vender', nome: 'Vender / promoção', exemploTitulo: 'SÓ ATÉ SEXTA', exemploTexto: 'Peça pelo WhatsApp', dica: 'Mostre o produto grande, a oferta em destaque e um prazo. Urgência vende.' },
  { id: 'informar', nome: 'Informar / ensinar', exemploTitulo: '3 DICAS RÁPIDAS', exemploTexto: 'Salve pra ver depois', dica: 'Título com número ou pergunta, texto curto e um pedido pra salvar ou compartilhar.' },
  { id: 'marca', nome: 'Fortalecer a marca', exemploTitulo: 'FEITO COM CUIDADO', exemploTexto: 'Conheça nossa história', dica: 'Mostre bastidores, pessoas e valores. Mantenha sempre as mesmas cores e fontes.' },
  { id: 'evento', nome: 'Evento / convite', exemploTitulo: 'VOCÊ ESTÁ CONVIDADO', exemploTexto: 'Sábado · 19h', dica: 'Data, hora e local bem visíveis. Um detalhe da decoração deixa o convite com a cara da festa.' },
]

export type Cor = { hex: string; papel: string }
export type Estilo = {
  id: string
  nome: string
  combina: string
  /** fonte dos títulos e fonte do texto (Google Fonts) */
  titulo: { familia: string; peso: number; caixaAlta?: boolean; italico?: boolean }
  texto: { familia: string; peso: number }
  /** fundo, principal, destaque, texto, apoio */
  paleta: [Cor, Cor, Cor, Cor, Cor]
}

export const estilos: Estilo[] = [
  {
    id: 'ousado', nome: 'Moderno e ousado', combina: 'Lojas jovens, moda, tecnologia, marketing',
    titulo: { familia: 'Archivo Black', peso: 400, caixaAlta: true, italico: true }, texto: { familia: 'Manrope', peso: 500 },
    paleta: [{ hex: '#0B0B0F', papel: 'Fundo' }, { hex: '#A63CFF', papel: 'Principal' }, { hex: '#C48BFF', papel: 'Destaque' }, { hex: '#FFFFFF', papel: 'Texto' }, { hex: '#26272B', papel: 'Apoio' }],
  },
  {
    id: 'comida', nome: 'Apetitoso e chamativo', combina: 'Hamburgueria, pizzaria, açaí, delivery',
    titulo: { familia: 'Bebas Neue', peso: 400, caixaAlta: true }, texto: { familia: 'Roboto', peso: 500 },
    paleta: [{ hex: '#1B1B1B', papel: 'Fundo' }, { hex: '#E63946', papel: 'Principal' }, { hex: '#FFB703', papel: 'Destaque' }, { hex: '#FFF8E7', papel: 'Texto' }, { hex: '#F77F00', papel: 'Apoio' }],
  },
  {
    id: 'elegante', nome: 'Elegante e sofisticado', combina: 'Estética, joias, moda festa, advocacia',
    titulo: { familia: 'Playfair Display', peso: 700 }, texto: { familia: 'Lato', peso: 400 },
    paleta: [{ hex: '#F5F0E6', papel: 'Fundo' }, { hex: '#1C1C1C', papel: 'Principal' }, { hex: '#B8902A', papel: 'Destaque' }, { hex: '#2A2622', papel: 'Texto' }, { hex: '#D9CDB8', papel: 'Apoio' }],
  },
  {
    id: 'minimalista', nome: 'Minimalista e limpo', combina: 'Clínicas, arquitetura, serviços, consultoria',
    titulo: { familia: 'Space Grotesk', peso: 700 }, texto: { familia: 'Inter', peso: 400 },
    paleta: [{ hex: '#FFFFFF', papel: 'Fundo' }, { hex: '#111111', papel: 'Principal' }, { hex: '#2F6BFF', papel: 'Destaque' }, { hex: '#1A1A1A', papel: 'Texto' }, { hex: '#EDEDED', papel: 'Apoio' }],
  },
  {
    id: 'natural', nome: 'Natural e acolhedor', combina: 'Café, produtos naturais, cosméticos, pet',
    titulo: { familia: 'Fraunces', peso: 700 }, texto: { familia: 'Nunito Sans', peso: 400 },
    paleta: [{ hex: '#F4EFE6', papel: 'Fundo' }, { hex: '#3F5A3C', papel: 'Principal' }, { hex: '#C97B4A', papel: 'Destaque' }, { hex: '#2B2B2B', papel: 'Texto' }, { hex: '#A3B18A', papel: 'Apoio' }],
  },
  {
    id: 'divertido', nome: 'Divertido e colorido', combina: 'Festas, doces, infantil, papelaria',
    titulo: { familia: 'Baloo 2', peso: 800 }, texto: { familia: 'Nunito', peso: 600 },
    paleta: [{ hex: '#FFF6E9', papel: 'Fundo' }, { hex: '#FF5A5F', papel: 'Principal' }, { hex: '#2EC4B6', papel: 'Destaque' }, { hex: '#3D348B', papel: 'Texto' }, { hex: '#FFC93C', papel: 'Apoio' }],
  },
  {
    id: 'tech', nome: 'Tecnológico', combina: 'Games, eletrônicos, impressão 3D, apps',
    titulo: { familia: 'Sora', peso: 700 }, texto: { familia: 'IBM Plex Sans', peso: 400 },
    paleta: [{ hex: '#0B1020', papel: 'Fundo' }, { hex: '#00C2FF', papel: 'Principal' }, { hex: '#7C5CFF', papel: 'Destaque' }, { hex: '#E6F1FF', papel: 'Texto' }, { hex: '#1E2A44', papel: 'Apoio' }],
  },
]

/** Tabela de cores: o que cada cor comunica e onde ela funciona */
export const tabelaCores = [
  { nome: 'Vermelho', hex: '#E63946', sensacao: 'Urgência, fome, paixão', usar: 'Promoção, comida, liquidação' },
  { nome: 'Laranja', hex: '#F77F00', sensacao: 'Energia, preço bom', usar: 'Delivery, ofertas, esporte' },
  { nome: 'Amarelo', hex: '#FFC93C', sensacao: 'Atenção, alegria', usar: 'Destaques, selos, infantil' },
  { nome: 'Verde', hex: '#3F8F4F', sensacao: 'Natural, saúde, dinheiro', usar: 'Produtos naturais, finanças, pet' },
  { nome: 'Azul', hex: '#2F6BFF', sensacao: 'Confiança, segurança', usar: 'Clínicas, serviços, tecnologia' },
  { nome: 'Roxo', hex: '#A63CFF', sensacao: 'Criatividade, premium', usar: 'Beleza, marketing, inovação' },
  { nome: 'Rosa', hex: '#FF6FA5', sensacao: 'Delicadeza, carinho', usar: 'Estética, doces, moda feminina' },
  { nome: 'Preto', hex: '#111111', sensacao: 'Luxo, força, elegância', usar: 'Moda, barbearia, marcas premium' },
  { nome: 'Branco', hex: '#FFFFFF', sensacao: 'Limpeza, simplicidade', usar: 'Fundo, saúde, minimalismo' },
  { nome: 'Dourado', hex: '#B8902A', sensacao: 'Exclusividade, valor', usar: 'Joias, eventos, detalhes de luxo' },
]

/** Fontes carregadas do Google Fonts só quando a pessoa chega no guia */
export const fontesGoogle =
  'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Roboto:wght@500&family=Playfair+Display:wght@700&family=Lato:wght@400&family=Space+Grotesk:wght@700&family=Inter:wght@400&family=Fraunces:opsz,wght@9..144,700&family=Nunito+Sans:wght@400&family=Baloo+2:wght@800&family=Nunito:wght@600&family=Sora:wght@700&family=IBM+Plex+Sans:wght@400&display=swap'
