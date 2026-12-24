/* EBM Connect. LARGO=1 grava no computador; sem, grava no celular. SISTEMA = endereço do sistema de demonstração, ESTADO = dados fictícios. */
const largo = process.env.LARGO === '1'
module.exports = {
  largo, url: process.env.SISTEMA, estado: process.env.ESTADO,
  abre: ['EBM Connect', 'A empresa inteira num lugar só.'],
  explica: [
    { titulo: 'Trabalho misturado no WhatsApp?', texto: 'O pedido se perde e o aviso ninguém lê.', seg: 2.8 },
    { logo: true, titulo: 'EBM Connect', texto: 'É um sistema só da sua empresa, no computador e no celular.', seg: 3.3 },
    { titulo: 'Tudo num lugar só', lista: ['Conversa', 'Tarefas', 'Avisos do RH', 'Salas de reunião'], seg: 3.2 },
  ],
  fecha: ['Com a cara da sua empresa', 'Peça uma demonstração no WhatsApp.'],
  async filme({ p, w, E, leg, zoom, toca, ir, escreve, corte, passo, MESA }) {
    const $ = (s, o) => p.locator(s, o), js = (f, a) => p.evaluate(f, a)
    const ver = async (v, d = 800) => { await zoom(null); const l = $(`.rail-btn[data-view="${v}"]`); if (await l.isVisible()) await toca(l, d); else { await ir($('#moreBtn')); E('clique'); await w(250); await js((v) => document.querySelector(`.rail-btn[data-view="${v}"]`).click(), v); await w(d) } }
    const Z = (d, m) => (MESA ? d : m)
    if (!MESA) await corte(async () => { await $('.conv', { hasText: 'Campanha de verão' }).click(); await w(900) })
    leg('Conversa do trabalho fora do WhatsApp'); await w(900)
    await passo('chat', async () => { if (MESA) await toca($('.conv', { hasText: 'Campanha de verão' }), 700); await zoom($('#msgInput'), Z(1.7, 1.3)); await escreve($('#msgInput'), 'Show, time! Mando hoje.', 40); await toca($('#sendBtn'), 1000) })
    await passo('figurinha', async () => { await toca($('#pickerBtn'), 400); await toca($('[data-xt=stk]'), 700); await toca($('[data-send-stk="sp:st08"]').first(), 500); const x = $('[data-xclose]'); if (await x.isVisible()) await toca(x, 1000) })
    await passo('arte', async () => {
      await js(() => document.querySelector('#backBtn')?.click()); leg('Arte de aniversário pronta em segundos'); await ver('feed', 700); await toca($('#artBtn'), 900)
      if (!MESA) await js(() => document.querySelector('.as-prev,#asCanvas,canvas')?.scrollIntoView({ block: 'center' }))
      const c = $('#modal canvas, #modal .as-prev').first(); await w(300); await zoom(await c.boundingBox(), Z(1.45, 1.15)); await w(2300)
      await corte(async () => { await js(() => document.querySelector('#modal [data-close]').click()); await w(300) })
    })
    await passo('tarefas', async () => { leg('Escreveu, apertou Enter, tá na lista'); await ver('tasks', 700); await zoom($('#tqTitle'), Z(1.55, 1.2)); await escreve($('#tqTitle'), 'Ligar pro fornecedor', 45); await $('#tqTitle').press('Enter'); await w(1700) })
    await passo('kanban', async () => { leg('Cada pedido na sua etapa'); await zoom(null); await toca($('#taskBoards button', { hasText: 'Produção' }), 700); await js(() => { const b = document.querySelector('#board'); if (b.classList.contains('hidden')) document.querySelector('#taskMode [data-mode=kanban]').click() }); await w(900); await js(() => document.querySelector('#board').scrollBy({ left: 420, behavior: 'smooth' })); await w(1900) })
    await passo('salas', async () => {
      leg('Sala reservada sem briga'); await ver('rooms', 700); await toca($('#roomDays button').nth(1), 500); await toca($('#newBookingBtn'), 600)
      await escreve($('#bkTitle'), 'Planejamento', 45); const h = $('#bkTimes [data-start]:not([disabled])').nth(6); await zoom(h, Z(1.35, 1.15)); await toca(h, 700); await zoom(null); await toca($('#bkSave'), 1700)
    })
    await passo('mural', async () => { leg('Você sabe quem leu o aviso'); await ver('mural', 700); const l = $('[data-mack]').first(); await l.scrollIntoViewIfNeeded(); await w(300); await zoom(l, Z(1.55, 1.2)); await w(700); await toca(l, 2000) })
    await passo('equipe', async () => { leg('Quem é quem na empresa'); await ver('team', 2300) })
    await passo('sobre', async () => {
      leg('Mudou a frase? Edita e salva'); await ver('about', 1100); await toca($('.abx-edit'), 600); const t = $('#abeBody [data-k=title]'); await zoom(t, Z(1.45, 1.15)); await toca(t, 100); await t.fill(''); await escreve(t, 'Sua marca em órbita.', 45); await zoom(null); await toca($('#abeSave'), 2000)
    })
    await passo('tema', async () => { leg('Claro ou escuro, você escolhe'); await ver('settings', 500); await toca($('[data-settheme=dark]'), 900); await ver('feed', 1900) })
  },
}
