/* Junta as peças que giram em volta do E numa imagem só (public/img/orbita.webp, 1024×1024).
   Uso: node scripts/artigo/orbita.cjs. As posições precisam bater com PECAS em src/three/satelites.ts */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const { execFileSync } = require('child_process')
const RAIZ = path.resolve(__dirname, '../..'), u = (f, t = 'image/webp') => `data:${t};base64,${fs.readFileSync(f).toString('base64')}`
const N = (n) => `${RAIZ}/public/img/nichos/${n}-full.webp`, A = (n) => `${RAIZ}/public/img/artigo/${n}-full.webp`, T = (n) => `${RAIZ}/scripts/artigo/telas/${n}.webp`
const im = (f, x, y, w, h) => `<img src="${u(f)}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">`
const html = `<style>@font-face{font-family:D;src:url(${u(`${RAIZ}/public/fonts/archivo-black.woff2`, 'font/woff2')})}@font-face{font-family:M;font-weight:200 800;src:url(${u(`${RAIZ}/public/fonts/manrope.woff2`, 'font/woff2')})}
*{margin:0}body{width:1024px;height:1024px;background:#111;position:relative;overflow:hidden}body>*{position:absolute;object-fit:cover;object-position:top}
.c{left:512px;top:696px;width:400px;height:240px;background:#ff4f93;color:#fff}.c b{position:absolute;left:30px;top:66px;font:italic 104px D;letter-spacing:-.05em}.c i{position:absolute;left:34px;bottom:24px;font:800 20px M}</style>
${im(N('eletricista-5'), 0, 0, 320, 400)}${im(N('petshop-1'), 640, 0, 320, 400)}
${im(T('gasto'), 0, 400, 256, 558)}${im(A('abnt-1'), 256, 400, 256, 362)}${im(A('slide-impacto-1'), 512, 400, 512, 288)}
<div class=c><b>LIS.</b><i>Corte, cor e unha</i></div>`
;(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1024, height: 1024 } })
  await p.setContent(html); await p.evaluate(() => document.fonts.ready); const png = '/tmp/orbita.png'; await p.screenshot({ path: png }); await b.close()
  execFileSync('python3', ['-I', '-c', 'import sys\nfrom PIL import Image\nImage.open(sys.argv[1]).convert("RGB").save(sys.argv[2],quality=80,method=6)', png, `${RAIZ}/public/img/orbita.webp`]); fs.unlinkSync(png)
})()
