/* Telas que explicam o que é o produto ANTES de mostrar ele funcionando. Rode depois de gravar.cjs.
   Uso: node scripts/video/explica.cjs ROTEIRO PASTA   (os textos ficam em `explica`, no roteiro) */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path')
const [, , NOME, OUT] = process.argv, R = require(path.resolve(__dirname, `roteiro-${NOME}.cjs`)), RAIZ = path.resolve(__dirname, '../..')
const u = (f, t) => `data:${t};base64,${fs.readFileSync(`${RAIZ}/${f}`).toString('base64')}`
;(async () => {
  const M = R.largo, W = M ? 1600 : 720, H = M ? 900 : 1578, b = await chromium.launch(), p = await b.newPage({ viewport: { width: W, height: H } })
  const css = `<style>@font-face{font-family:D;src:url(${u('public/fonts/archivo-black.woff2', 'font/woff2')})}@font-face{font-family:M;font-weight:200 800;src:url(${u('public/fonts/manrope.woff2', 'font/woff2')})}*{margin:0;box-sizing:border-box}
  body{width:${W}px;height:${H}px;background:#0b0b0d;color:#fff;font-family:M;display:grid;place-content:center;justify-items:center;text-align:center;padding:0 ${M ? 190 : 48}px}
  h2{font:italic 400 ${M ? 100 : 82}px/1.02 D;font-synthesis:style;text-transform:uppercase;letter-spacing:-.02em;text-wrap:balance}
  p{font-size:${M ? 42 : 42}px;font-weight:600;line-height:1.35;color:#d5d7dc;margin-top:34px;text-wrap:balance;max-width:${M ? 1000 : 620}px}
  .n{font-size:${M ? 150 : 128}px;font-weight:800;letter-spacing:-.045em;color:#2bd576;margin-top:44px;line-height:1;white-space:nowrap}.n+p{margin-top:26px}
  ul{list-style:none;padding:0;margin-top:48px;display:grid;gap:16px;${M ? 'grid-template-columns:1fr 1fr' : ''}}li{background:#1b1c20;border-radius:18px;padding:22px 40px;font-size:42px;font-weight:700}
  img{width:${M ? 300 : 340}px;margin-bottom:34px}</style>`
  for (const [i, x] of R.explica.entries()) {
    await p.setContent(`${css}<body>${x.logo ? `<img src="${u('public/img/ebm-simbolo.svg', 'image/svg+xml')}">` : ''}<h2>${x.titulo}</h2>${x.numero ? `<div class=n>${x.numero}</div>` : ''}${x.lista ? `<ul>${x.lista.map((l) => `<li>${l}</li>`).join('')}</ul>` : ''}${x.texto ? `<p>${x.texto}</p>` : ''}`)
    await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: `${OUT}/ex${i}.png` })
  }
  fs.writeFileSync(`${OUT}/explica.json`, JSON.stringify(R.explica.map((x) => x.seg || 3))); await b.close()
})().catch((e) => { console.log('FALHOU', e.message.slice(0, 300)); process.exit(1) })
