/* EBM Gastos (celular). SISTEMA = endereço do app aberto sem a trava, ESTADO = dados fictícios. */
module.exports = {
  largo: false, url: process.env.SISTEMA, estado: process.env.ESTADO,
  abre: ['EBM Gastos', 'Saiba quanto dá pra gastar hoje.'],
  explica: [
    { titulo: 'Cadê meu dinheiro?', texto: 'O salário cai e, quando você vê, já foi.', seg: 2.6 },
    { logo: true, titulo: 'EBM Gastos', texto: 'É um app de celular pra anotar o que você ganha e o que você gasta.', seg: 3.4 },
    { titulo: 'Ele faz a conta', numero: 'R$ 89,58', texto: 'É quanto ainda dá pra gastar hoje, já tirando as contas do mês.', seg: 3.6 },
  ],
  fecha: ['Teste 14 dias grátis', 'Chama no WhatsApp.'],
  async filme({ p, w, leg, zoom, toca, corte, passo }) {
    const B = (x, o) => p.getByRole('button', { name: x, ...o }).first(), nav = (t) => p.locator('nav').getByText(t, { exact: true })
    const digita = async (v) => { for (const d of v) await toca(B(d, { exact: true }), 90) }
    const rola = async (y) => { await p.locator('.screen').evaluate((e, y) => e.scrollBy({ top: y, behavior: 'smooth' }), y); await w(1500) }
    leg('Quanto dá pra gastar hoje'); await zoom(p.locator('.sum'), 1.35); await w(1900)
    await passo('conta', async () => { await zoom(null); await w(500); await toca(p.locator('.sum'), 400); await w(2900); await toca(B('Entendi'), 500) })
    await passo('gasto', async () => { leg('Gastou? Digita e toca'); await w(400); await toca(B('Pix', { exact: true }), 200); await digita('12,5'); await toca(B(/Salvar em Padaria/), 1900) })
    await passo('repete', async () => { leg('Gasto de sempre: um toque'); await zoom(p.locator('.chip.rep').first(), 1.3); await w(800); await toca(p.locator('.chip.rep').first(), 700); await zoom(null); await w(1300) })
    await passo('parcela', async () => { leg('Parcelou? O app divide'); await toca(B('Crédito', { exact: true }), 200); await digita('300'); await toca(B('Parcelar'), 900); await toca(p.locator('.parc button').nth(2), 500); await toca(B('Salvar em Compras'), 1900) })
    await passo('paguei', async () => { leg('Conta venceu? Ele avisa'); await zoom(B('Paguei'), 1.3); await w(1300); await toca(B('Paguei'), 500); await zoom(null); await w(1100) })
    await passo('meta', async () => { leg('Guarde pra sua meta'); await toca(nav('Entradas'), 900); await toca(B('Guardar', { exact: true }), 600); await toca(p.getByText('R$ 100', { exact: true }), 500); await toca(p.locator('.sheet .btn.pri'), 500); await w(1700) })
    await passo('resumo', async () => { leg('Veja pra onde foi o dinheiro'); await toca(nav('Relatórios'), 300); await toca(B('Resumo'), 900); await rola(330); await rola(330) })
    await passo('dicas', async () => { leg('E onde dá pra economizar'); await p.locator('.screen').evaluate((e) => e.scrollTo({ top: 0 })); await toca(B('Dicas', { exact: true }), 1500); await rola(180); await w(900) })
  },
}
