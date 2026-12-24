/* Fotos dos aplicativos que aparecem no site, com um contorno na parte que a legenda explica.
   Uso: GASTOS=http://localhost:4303/ GASTOS_ESTADO=dados.json CONNECT=http://localhost:4302/ CONNECT_ESTADO=estado.json node scripts/telas.cjs [nomes]
   Saída: public/img/apps/NOME.webp (as legendas ficam em src/data/telas.ts) */
const { chromium } = require('playwright'); const { execFileSync } = require('child_process'); const fs = require('fs'); const path = require('path')
const E = process.env, SAIDA = path.resolve(__dirname, '../public/img/apps'), pedidos = process.argv.slice(2)
const G = (p) => ({ B: (n, o) => p.getByRole('button', { name: n, ...o }).first(), nav: (t) => p.locator('nav').getByText(t, { exact: true }).click() })
const ver = (p, v) => p.evaluate((v) => document.querySelector(`.rail-btn[data-view="${v}"]`).click(), v)
const FOTOS = {
  // nome: [app, preparo → devolve o que ganha o contorno]
  'gastos-hoje': ['GASTOS', async (p) => p.locator('.sum')],
  'gastos-anotar': ['GASTOS', async (p) => { const { B } = G(p); await B('Crédito', { exact: true }).click(); for (const d of '300') await B(d, { exact: true }).click(); await B('Parcelar').click(); return p.locator('.parc') }],
  'gastos-metas': ['GASTOS', async (p) => { await G(p).nav('Entradas'); await p.waitForTimeout(500); return G(p).B('Guardar', { exact: true }) }],
  'gastos-resumo': ['GASTOS', async (p) => { await G(p).nav('Relatórios'); await p.waitForTimeout(400); await G(p).B('Resumo').click(); return null }],
  'connect-chat': ['CONNECT', async (p) => { await p.locator('.conv', { hasText: 'Campanha de verão' }).click(); return p.locator('.composer') }],
  'connect-quadro': ['CONNECT', async (p) => { await ver(p, 'tasks'); await p.locator('#taskBoards button', { hasText: 'Produção' }).click(); await p.waitForTimeout(400); await p.evaluate(() => { document.querySelector('#board').scrollLeft = 290 }); await p.evaluate(() => { const v = document.querySelector('#view-tasks'); v.scrollTop = 9999 }); await p.waitForTimeout(500); return p.locator('.flow-col', { hasText: 'Em criação' }) }],
  'connect-mural': ['CONNECT', async (p) => { await ver(p, 'mural'); const l = p.locator('[data-mack]').first(); await p.waitForTimeout(400); await l.evaluate((e) => e.scrollIntoView({ block: 'center' })); return l }],
  'connect-arte': ['CONNECT', async (p) => { await ver(p, 'feed'); await p.locator('#artBtn').click(); await p.waitForTimeout(1200); await p.evaluate(() => document.querySelector('.as-prev,#asCanvas,canvas')?.scrollIntoView({ block: 'center' })); return null }],
}
;(async () => {
  fs.mkdirSync(SAIDA, { recursive: true }); const tmp = fs.mkdtempSync('/tmp/telas-'); const b = await chromium.launch()
  const um = async ([nome, [app, prepara]]) => {
    const c = await b.newContext({ viewport: { width: 390, height: 800 }, deviceScaleFactor: 2, storageState: E[app + '_ESTADO'], locale: 'pt-BR', timezoneId: 'America/Sao_Paulo', serviceWorkers: 'block' })
    const p = await c.newPage(); p.setDefaultTimeout(8000)
    try {
      await p.goto(E[app]); await p.waitForTimeout(1500); const alvo = await prepara(p); await p.waitForTimeout(900)
      const r = alvo && (await alvo.boundingBox())
      if (r) await p.evaluate(([r, raio]) => { const d = document.createElement('div'); d.style.cssText = `position:fixed;z-index:9999;left:${r.x - 7}px;top:${r.y - 7}px;width:${r.width + 14}px;height:${r.height + 14}px;border:4px solid #a63cff;border-radius:${raio + 7}px;box-shadow:0 0 0 5px rgb(166 60 255/.22)`; document.body.append(d) }, [r, await alvo.evaluate((e) => Math.min(parseFloat(getComputedStyle(e).borderRadius) || 12, e.offsetHeight / 2))])
      await p.screenshot({ path: `${tmp}/${nome}.png` })
    } catch (e) { console.log('PROBLEMA', nome, e.message.slice(0, 200)); process.exitCode = 1; await p.screenshot({ path: `${tmp}/erro-${nome}.png` }).catch(() => {}) }
    await c.close()
  }
  await Promise.all(Object.entries(FOTOS).filter(([n]) => !pedidos.length || pedidos.includes(n)).map(um)); await b.close()
  execFileSync('python3', ['-I', '-c', "import glob,os,sys\nfrom PIL import Image\nfor f in glob.glob(sys.argv[1]+'/[!e]*.png')+glob.glob(sys.argv[1]+'/e[!r]*.png'): Image.open(f).convert('RGB').resize((640,1313),Image.LANCZOS).save(sys.argv[2]+'/'+os.path.basename(f)[:-4]+'.webp',quality=82,method=6)", tmp, SAIDA])
})()
