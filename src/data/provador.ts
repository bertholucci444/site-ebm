/* Provador da página inicial, capas ao vivo e vitrine do artigo em /estudantes/. */
export const provador = {
  rotulo: 'TESTA AGORA, SEM CADASTRO',
  titulo: 'COMO FICA **NA SUA MARCA?**',
  sub: 'Escreve o nome, escolhe a cor e a letra. O post muda na hora, e este site também.',
  aviso: 'Isso é só um gostinho. A arte de verdade é feita do zero, com suas fotos e seu jeito de falar.',
  exemplo: { nome: 'Casa Aurora', vende: 'pão quentinho' },
}

export const cores = [
  { nome: 'Laranja', hex: '#ff5a1f' },
  { nome: 'Vermelho', hex: '#e11d2e' },
  { nome: 'Rosa', hex: '#ff4d8d' },
  { nome: 'Amarelo', hex: '#ffc21a' },
  { nome: 'Verde', hex: '#1fa85a' },
  { nome: 'Azul', hex: '#1f6bff' },
  { nome: 'Roxo', hex: '#a63cff' },
]

/** `largura` = quanto cada letra ocupa em média; serve pro texto nunca estourar a arte. */
export const letras = [
  { id: 'forte', nome: 'Forte', familia: "'Archivo Black', Impact, sans-serif", peso: 400, italico: true, caixa: true, largura: 0.79, linha: 0.92 },
  { id: 'elegante', nome: 'Elegante', familia: "'Playfair', Georgia, serif", peso: 700, italico: false, caixa: false, largura: 0.55, linha: 0.98 },
  { id: 'limpa', nome: 'Limpa', familia: "'Poppins', system-ui, sans-serif", peso: 700, italico: false, caixa: false, largura: 0.64, linha: 1 },
  { id: 'mao', nome: 'Feita à mão', familia: "'Pacifico', cursive", peso: 400, italico: false, caixa: false, largura: 0.52, linha: 1.25 },
] as const

export const propostas = [
  { id: 'noite', nome: 'Noite' },
  { id: 'cor', nome: 'Cor cheia' },
  { id: 'papel', nome: 'Papel' },
] as const

/* ---------- estudantes ---------- */
export const vitrine = {
  titulo: 'UM ARTIGO, **QUATRO ENTREGAS**',
  sub: 'Este artigo é meu, da faculdade. Do mesmo texto saíram as páginas em ABNT, os slides, o folder e o mapa mental.',
  aviso: 'Artigo de Eduardo Bertholucci Mendonça, IFSP, 2026. Aqui tem só uma amostra. Trabalho escolar de cliente nunca aparece no site.',
}

export const estilos = [
  { id: 'sobrio', nome: 'Sóbrio', quando: 'Pra banca, TCC e professor mais tradicional.' },
  { id: 'editorial', nome: 'Clássico', quando: 'Cara de livro. Bom pra humanas, direito e história.' },
  { id: 'impacto', nome: 'Impacto', quando: 'Pra seminário, feira e apresentação que precisa prender a sala.' },
] as const

export const formatos = [
  { id: 'abnt', nome: 'Artigo em ABNT', pecas: ['Título e resumo', 'Introdução', 'Quadro com fonte', 'Referências'], w: 1000, h: 1414 },
  { id: 'slide', nome: 'Slides', pecas: ['Capa', 'O problema', 'O número que abre a conversa', 'Objetivos', 'Seleção dos estudos', 'Causa e efeito', 'Resultados', 'Conclusão'], w: 1600, h: 900 },
  { id: 'folder', nome: 'Folder', pecas: ['Lado de fora', 'Lado de dentro'], w: 1600, h: 1131 },
  { id: 'mapa', nome: 'Mapa mental', pecas: ['Mapa mental'], w: 1600, h: 1000 },
] as const

/** Enxuto é o padrão. As falas saíram do roteiro da apresentação do artigo. */
export const slidesTexto = {
  titulo: 'Slide curto, de propósito.',
  porque: 'Muito professor desconta nota de quem fica lendo o slide. Por isso a tela leva só o essencial, em letra grande, e a explicação fica com você.',
  mais: 'Seu professor pede mais conteúdo na tela? Também faço, é só falar.',
  versoes: [
    { id: 'slide', nome: 'Enxuto' },
    { id: 'texto', nome: 'Com mais texto' },
  ],
  falas: [
    'Boa noite. Meu trabalho é sobre acuracidade de estoque e ruptura invisível no e-commerce.',
    'Na loja física, o cliente vê a prateleira vazia. Na online, ele compra pelo que o site mostra. A falta só aparece depois que ele já pagou.',
    'Esse erro é comum. Um estudo com 37 lojas de um varejista encontrou 65% dos registros de estoque errados.',
    'Eu quis saber o que isso causa em três pontos: no nível de serviço, na experiência do cliente e na reputação da loja.',
    'Encontrei 93 registros. Depois da triagem ficaram 15. Somei 8 do Google Acadêmico e analisei 23 estudos.',
    'Os estudos descrevem a mesma cadeia: o saldo não bate, a falta aparece na separação, o pedido cai e o cliente reclama ou troca de loja.',
    'Um atraso acima de 48 horas reduz em 20,61% a chance de o cliente comprar de novo.',
    'A divergência de estoque derruba o serviço e a confiança. Ainda falta medir isso em lojas online. Obrigado, fico à disposição.',
  ],
}

export const capas = {
  titulo: 'AGORA COM **O SEU TEMA**',
  sub: 'Escreve o tema do seu trabalho e veja a capa nas três propostas.',
  exemplo: 'O uso do celular em sala de aula',
}
