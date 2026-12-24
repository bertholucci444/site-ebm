/** Fotos dos aplicativos por dentro. As imagens saem de scripts/telas.cjs (dados fictícios). */
export type Tela = { arquivo: string; titulo: string; texto: string; alt: string }

export const telasGastos: Tela[] = [
  { arquivo: 'gastos-hoje', titulo: 'Quanto dá pra gastar hoje', texto: 'O número já desconta as contas do mês.', alt: 'Tela inicial do EBM Gastos: pode gastar hoje R$ 89,58' },
  { arquivo: 'gastos-anotar', titulo: 'Parcelou? Ele divide', texto: 'Cada parcela cai no mês certo.', alt: 'Escolha do número de parcelas de uma compra de R$ 300' },
  { arquivo: 'gastos-metas', titulo: 'Guarde pra uma meta', texto: 'Você vê quanto já tem e quanto falta.', alt: 'Meta Viagem pra praia com R$ 640 guardados de R$ 2.000' },
  { arquivo: 'gastos-resumo', titulo: 'Veja pra onde foi', texto: 'O mês inteiro em uma tela.', alt: 'Relatório do mês com total gasto, média por dia e gráfico' },
]

export const telasConnect: Tela[] = [
  { arquivo: 'connect-chat', titulo: 'Conversa só de trabalho', texto: 'Separada do WhatsApp, com grupo por setor.', alt: 'Conversa em grupo no EBM Connect' },
  { arquivo: 'connect-quadro', titulo: 'Cada pedido na sua etapa', texto: 'Todo mundo vê onde está parado.', alt: 'Quadro de produção com os pedidos separados por etapa' },
  { arquivo: 'connect-mural', titulo: 'O RH sabe quem leu', texto: 'A pessoa toca em “Li e estou ciente”.', alt: 'Comunicado do RH com o botão Li e estou ciente' },
  { arquivo: 'connect-arte', titulo: 'Aniversário já com arte', texto: 'Sai pronta em segundos, com foto e nome.', alt: 'Arte de aniversário pronta para publicar no feed' },
]
