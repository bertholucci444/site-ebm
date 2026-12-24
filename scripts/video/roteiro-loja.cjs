/* Reels "Tenho uma loja" (1080×1920): a pessoa entra no site, escolhe o ramo e monta o pedido. SISTEMA = endereço do site. */
module.exports = {
  largo: false, reels: true, url: process.env.SISTEMA, abre: ['', ''], fecha: ['', ''],
  async filme({ p, w, leg, zoom, toca, passo }) {
    const rola = async (y, t = 1200) => { await p.evaluate((y) => window.scrollBy({ top: y, behavior: 'smooth' }), y); await w(t) }
    const ate = async (l, topo, t = 1200) => rola((await l.boundingBox()).y - topo, t)
    const B = (n) => p.getByRole('button', { name: n }).first()
    leg('Toca em “Tenho uma loja”'); await w(2300)
    await passo('loja', async () => { await toca(p.locator('#topo a', { hasText: 'Tenho uma loja' }), 1800) })
    await passo('ramo', async () => { leg('Escolhe o seu ramo'); await ate(p.locator('#nichos .aba').first(), 130, 1000); await toca(B('Pizzaria'), 1700); await toca(B('Salão de beleza'), 1500) })
    await passo('feed', async () => { leg('Vê o Instagram pronto'); await rola(330, 1700); await toca(p.locator('#nichos li button').nth(4), 2000); await p.keyboard.press('Escape'); await w(300) })
    await passo('pedido', async () => { leg('Monta o seu pedido'); await ate(p.locator('#painel-servicos'), 130, 1500); await toca(B('Adicionar Story ao pedido'), 600); await ate(B('Adicionar Post no feed ao pedido'), 560, 900); await toca(B('Adicionar Post no feed ao pedido'), 600); await ate(B('Adicionar Vídeo de divulgação ao pedido'), 560, 1000); await toca(B('Adicionar Vídeo de divulgação ao pedido'), 900) })
    await passo('marca', async () => { leg('Tem logo, cardápio e site'); await ate(p.locator('#servicos [role=tablist]'), 130, 1100); await toca(p.getByRole('tab', { name: 'Sua marca e sua loja' }), 1300); await rola(420, 1200); await rola(560, 1300); await rola(620, 1300) })
    await passo('zap', async () => { leg('E manda no WhatsApp'); await toca(B(/^Carrinho/), 1500); const f = p.getByRole('link', { name: /Finalizar no WhatsApp/ }); await zoom(f, 1.15); await w(2600) })
  },
}
