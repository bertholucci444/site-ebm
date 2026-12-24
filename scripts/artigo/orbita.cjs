/* Placas de serviço que giram em volta do E, numa imagem só (public/img/orbita.webp, 1024×1024).
   Pra trocar um serviço: mude a lista e rode node scripts/artigo/orbita.cjs. A grade (3×2, 340×320) é a mesma de src/three/satelites.ts */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const { execFileSync } = require('child_process')
const RAIZ = path.resolve(__dirname, '../..')
// nome, fundo, cor do desenho e da letra, desenho (caixa 120×80)
const SERVICOS = [
  ['POSTS', '#ffd21a', '#111', '<rect x="26" y="4" width="68" height="72" rx="10"/><path d="M60 58 42 40a11 11 0 0 1 18-12 11 11 0 0 1 18 12Z" fill="currentColor"/>'],
  ['LOGO', '#ff4f93', '#fff', '<ellipse cx="60" cy="40" rx="50" ry="24" transform="rotate(-16 60 40)"/><path d="M60 16 66 34 84 40 66 46 60 64 54 46 36 40 54 34Z" fill="currentColor"/>'],
  ['CURRÍCULO', '#ff5c1f', '#fff', '<rect x="30" y="2" width="60" height="76" rx="8"/><circle cx="60" cy="24" r="9" fill="currentColor"/><path d="M44 48h32M44 62h20"/>'],
  ['SITE', '#2f7bff', '#fff', '<rect x="12" y="6" width="96" height="68" rx="10"/><path d="M12 26h96"/><path d="M26 42h34M26 56h22"/><rect x="72" y="40" width="22" height="20" rx="3" fill="currentColor"/>'],
  ['SLIDES', '#17171b', '#fff', '<rect x="14" y="4" width="92" height="56" rx="8"/><path d="M60 60v16M42 76h36M36 46V34M60 46V20M84 46V28"/>'],
  ['TCC', '#f3f1ec', '#111', '<path d="M60 8 8 32l52 24 52-24Z" fill="currentColor"/><path d="M30 46v20c16 12 44 12 60 0V46M104 36v26"/>'],
]
const html = `<style>@font-face{font-family:D;src:url(data:font/woff2;base64,${fs.readFileSync(`${RAIZ}/public/fonts/archivo-black.woff2`).toString('base64')})}
*{margin:0}body{width:1024px;height:1024px;background:#111;position:relative}div{position:absolute;width:340px;height:320px;text-align:center;overflow:hidden}svg{position:absolute;left:62px;top:36px;width:216px;height:144px;fill:none;stroke:currentColor;stroke-width:7;stroke-linecap:round;stroke-linejoin:round}b{position:absolute;left:0;right:0;bottom:34px;font:italic 78px/1 D;letter-spacing:-.03em;white-space:nowrap}</style>
${SERVICOS.map(([n, f, c, d], i) => `<div style="left:${(i % 3) * 340}px;top:${Math.floor(i / 3) * 320}px;background:${f};color:${c}"><svg viewBox="0 0 120 80">${d}</svg><b>${n}</b></div>`).join('')}`
;(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1024, height: 1024 } })
  await p.setContent(html); await p.evaluate(async () => {
    await document.fonts.load('78px D')
    for (const e of document.querySelectorAll('b')) { const r = document.createRange(); r.selectNodeContents(e); const w = r.getBoundingClientRect().width; e.style.fontSize = Math.min(92, (78 * 296) / w) + 'px' }
  })
  const png = '/tmp/orbita.png'; await p.screenshot({ path: png }); await b.close()
  execFileSync('python3', ['-I', '-c', 'import sys\nfrom PIL import Image\nImage.open(sys.argv[1]).convert("RGB").save(sys.argv[2],quality=86,method=6)', png, `${RAIZ}/public/img/orbita.webp`]); fs.unlinkSync(png)
})()
