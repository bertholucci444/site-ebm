/* Refaz as logos com o nome da marca (assets/logo) e as imagens de prévia do link (public/og-*.jpg).
   Uso: node scripts/marca.cjs  e depois  python3 scripts/optimize-images.py */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path')
const RAIZ = path.resolve(__dirname, '..'), L = `${RAIZ}/assets/logo`, u = (f, t) => `data:${t};base64,${fs.readFileSync(f).toString('base64')}`
const NOME = 'STUDIO', SVG = u(`${L}/ebm-simbolo.svg`, 'image/svg+xml')
const F = `<style>@font-face{font-family:D;src:url(${u(`${RAIZ}/public/fonts/archivo-black.woff2`, 'font/woff2')})}@font-face{font-family:M;font-weight:200 800;src:url(${u(`${RAIZ}/public/fonts/manrope.woff2`, 'font/woff2')})}*{margin:0;box-sizing:border-box}body{position:relative;overflow:hidden;font-family:M}body>*{position:absolute}</style>`
// logos cheias: aproveita o desenho original e troca só a linha do nome
const cheia = (arq, fundo, cor) => [`${arq}.png`, 1080, 1080, `<img src="${u(`${L}/${arq}.png`, 'image/png')}" style="inset:0;width:1080px"><div style="left:0;width:100%;top:770px;height:70px;background:${fundo}"></div><b style="left:0;width:100%;text-align:center;top:776px;font:800 38px M;letter-spacing:.42em;padding-left:.42em;color:${cor}">EBM ${NOME}</b>`]
const og = (t, p) => `<body style="background:#08080a;color:#fff"><div style="left:72px;top:84px;width:640px"><h1 style="font:italic 88px/.94 D;letter-spacing:-.02em">${t}</h1><p style="font:600 33px/1.35 M;margin-top:30px;color:#d5d7dc;width:520px">${p}</p><p style="font:800 28px M;margin-top:36px">EBM Studio</p></div><img src="${SVG}" style="right:28px;top:150px;width:520px">`
const TUDO = [
  ['ebm-logo-assinatura.png', 1080, 1080, `<body style="background:#08080a"><img src="${SVG}" style="left:145px;top:432px;width:390px"><b style="left:575px;top:424px;font:italic 118px/1 D;letter-spacing:-.03em;color:#fff">EBM</b><b id=n style="left:577px;top:556px;font:800 50px/1 M;letter-spacing:.335em;color:#fff">${NOME}</b>`],
  cheia('ebm-logo-fundo-claro', '#edebe6', '#08080a'), cheia('ebm-logo-fundo-preto', '#08080a', '#d5d7dc'), cheia('ebm-logo-fundo-roxo', '#a63cff', '#fff'),
  ['ebm-banner-1584x396.png', 1584, 396, `<body style="background:#08080a;color:#fff"><svg viewBox="0 0 1584 396" style="inset:0"><g fill="none" stroke="#a63cff" transform="translate(250 0)"><ellipse cx="1330" cy="190" rx="400" ry="130" stroke-width="4" transform="rotate(-20 1330 190)" opacity=".8"/><ellipse cx="1360" cy="190" rx="330" ry="95" stroke-width="2" transform="rotate(-20 1360 190)" opacity=".5"/></g></svg><img src="${SVG}" style="left:70px;top:88px;width:400px"><div style="left:528px;top:84px"><h1 style="font:italic 54px/.96 D;letter-spacing:-.02em">ARTE, SITE E<br>TRABALHO ACADÊMICO</h1><p style="font:600 26px M;margin-top:22px;color:#d5d7dc">Posts · Logo · Cardápio · Site · Slides · TCC</p><p style="font:800 26px M;margin-top:14px">(19) 99873-3599 · @ebm.studioo</p></div>`],
  ['../../public/og-image.jpg', 1200, 630, og('DO QUE VOCÊ <span style="color:#b45cff">PRECISA?</span>', 'Arte e vídeo pra loja, trabalho de faculdade, currículo e sistema pra empresa.')],
  ['../../public/og-estudantes.jpg', 1200, 630, og('SEU TRABALHO <span style="color:#b45cff">PRONTO.</span>', 'ABNT, TCC, slides, relatório e revisão pra escola e faculdade.')],
]
;(async () => {
  const b = await chromium.launch()
  for (const [n, w, h, html] of TUDO) { const p = await b.newPage({ viewport: { width: w, height: h } }); await p.setContent(F + html); await p.evaluate(() => document.fonts.ready); const f = path.join(L, n); await p.screenshot(n.endsWith('.jpg') ? { path: f, type: 'jpeg', quality: 86 } : { path: f }); await p.close() }
  await b.close(); console.log('marca pronta')
})()
