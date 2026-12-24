/* Artes de fundo dos cards de serviço pra estudante, feitas com as peças reais do artigo.
   Uso: node scripts/artigo/cards.cjs   (rode depois do gerar.cjs). Pra refazer só alguns: node scripts/artigo/cards.cjs story logo */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const { execFileSync } = require('child_process')
const RAIZ = path.resolve(__dirname, '../..'), A = `${RAIZ}/public/img/artigo`, SAIDA = `${RAIZ}/public/img/cards`
const u = (f, t) => `data:${t};base64,${fs.readFileSync(f).toString('base64')}`
const img = (n, css) => `<img src="${u(`${A}/${n}-full.webp`, 'image/webp')}" style="${css}">`
const F = `@font-face{font-family:D;src:url(${u(`${RAIZ}/public/fonts/archivo-black.woff2`, 'font/woff2')})}@font-face{font-family:M;font-weight:200 800;src:url(${u(`${RAIZ}/public/fonts/manrope.woff2`, 'font/woff2')})}`
const P3 = 'perspective(1500px) rotateX(24deg) rotateY(-16deg) rotateZ(7deg)'
const no = (x, y, w, t, c = '') => `<div class="no ${c}" style="left:${x}px;top:${y}px;width:${w}px">${t}</div>`
const CARDS = {
  // [textura, semente, html]
  slides: ['fumaca', 4, img('slide-sobrio-3', 'width:470px;left:20px;top:150px;transform:rotate(-13deg)') + img('slide-editorial-4', 'width:490px;left:400px;top:120px;transform:rotate(11deg)') + img('slide-impacto-1', 'width:560px;left:165px;top:42px;transform:rotate(-3deg)')],
  abnt: ['tecido', 3, `<div style="left:150px;top:-40px;width:560px;height:792px;transform:${P3}">${img('abnt-2', 'width:560px')}<s style="left:80px;top:0;height:792px"></s><s style="right:54px;top:0;height:792px"></s><s class=h style="top:80px;left:0;width:560px"></s><em style="left:12px;top:92px">3 cm</em><em style="right:2px;top:92px">2 cm</em></div>`],
  tcc: ['fios', 5, `<div style="left:215px;top:-120px;width:400px;height:480px;transform-style:preserve-3d;transform:perspective(1500px) rotateX(46deg) rotateZ(-24deg)">${Array.from({ length: 34 }, (_, i) => `<div style="inset:0;background:${i < 3 ? '#8f2df0' : i % 2 ? '#fff' : '#b9b4c6'};transform:translateZ(${i * 3}px)"></div>`).join('')}<div style="inset:0;transform:translateZ(103px)">${img('abnt-1', 'width:400px;height:480px;object-fit:cover;object-position:top;box-shadow:none')}</div></div>`],
  relatorio: ['raio', 7, `<div style="inset:0;transform:perspective(1300px) rotateX(16deg) rotateY(20deg)">${[93, 84, 46, 16, 15].map((n, i) => `<div class="bar ${i === 4 ? 'on' : ''}" style="left:${120 + i * 122}px;height:${n * 3.4}px"><b>${n}</b></div>`).join('')}<div style="left:90px;right:60px;top:392px;height:5px;background:#fff"></div></div>`],
  artigo: ['fumaca', 8, [4, 3, 2, 1].map((n, i) => img(`abnt-${n}`, `width:350px;left:${440 - i * 105}px;top:${36 + (i % 2) * 14}px;transform:rotate(${12 - i * 7}deg);transform-origin:50% 100%`)).join('')],
  revisao: ['tecido', 6, `<div class=papel><p>O resultado, <u>concerteza<i>com certeza</i></u>, mostra</p><p>que a loja <u>perdem<i>perde</i></u> venda por falta</p><p>de controle do estoque.</p></div>`],
  mapa: ['fumaca', 11, img('mapa-impacto-1', `width:900px;left:-50px;top:-60px;transform:perspective(1500px) rotateX(20deg) rotateZ(-5deg)`)],
  fluxo: ['fios', 9, `<div style="inset:0;transform:perspective(1500px) rotateX(18deg) rotateY(-12deg) rotateZ(3deg)"><svg viewBox="0 0 800 460" fill="none" stroke="#b968ff" stroke-width="6"><path d="M400 90v44M400 236v50H210v34M400 286h190v34"/></svg>${no(270, 30, 260, 'Pedido entrou')}<div class=los>Tem no<br>estoque?</div>${no(90, 320, 240, 'Separa', 'on')}${no(470, 320, 240, 'Avisa o cliente')}</div>`],
  banner: ['raio', 3, `<div class=pst><small>Revisão sistemática</small><h1>Vendeu.<br><b>E não tinha.</b></h1><strong>65%</strong><p>dos registros de estoque de 37 lojas estavam errados</p><q>DeHoratius e Raman (2008)</q></div>`],
}
const CSS = `${F}*{margin:0;box-sizing:border-box}body{width:800px;height:460px;overflow:hidden;position:relative;background:#0c0c0e}body>*,body div>div,img,s,em,svg{position:absolute}img,.papel,.pst{box-shadow:0 30px 70px rgba(0,0,0,.65)}.bg{inset:0;width:100%;height:100%;box-shadow:none;filter:saturate(.22)}svg{inset:0}
s{border-left:4px dashed #a63cff}s.h{border:0;border-top:4px dashed #a63cff}em{font:800 26px M;background:#a63cff;color:#fff;padding:3px 9px}
.bar{bottom:68px;width:92px;background:linear-gradient(#5d5a68,#26252c)}.bar.on{background:#a63cff;box-shadow:0 0 70px #a63cff}.bar b{position:absolute;top:-52px;width:100%;text-align:center;font:italic 42px D;color:#fff}
.papel{left:40px;top:60px;width:860px;height:520px;background:#f4f1ea;color:#1a1a1a;padding:44px 56px;font:42px/96px "Liberation Serif",serif;transform:rotate(-3deg)}.papel p{white-space:nowrap}.papel u{position:relative;text-decoration:line-through #e0243c 5px}.papel u i{position:absolute;left:0;top:-46px;font:italic 700 40px/1 "Liberation Serif",serif;color:#e0243c;transform:rotate(-3deg);text-decoration:none;display:inline-block}
.no{height:74px;display:grid;place-items:center;background:#1c1b22;border:3px solid #6b6878;color:#fff;font:800 27px M;border-radius:12px}.no.on{background:#8f2df0;border-color:#c48bff;box-shadow:0 0 50px rgba(166,60,255,.7)}.los{left:300px;top:134px;width:200px;height:104px;display:grid;place-items:center;text-align:center;font:800 23px/1.05 M;color:#fff;background:#3d0d75;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
.pst{left:215px;top:-14px;width:400px;height:560px;background:#a3271f;color:#fff;padding:38px 34px;transform:perspective(1300px) rotateY(-17deg) rotateX(6deg) rotateZ(2deg)}.pst small{font:700 17px M}.pst h1{font:italic 58px/.92 D;text-transform:uppercase;margin:12px 0 22px;letter-spacing:-.03em}.pst b{font-weight:400;color:#ffd9a0}.pst strong{font:italic 140px/.9 D;letter-spacing:-.05em}.pst p{font:700 21px/1.3 M;margin-top:14px}.pst q{quotes:none;font:600 15px M}`
const loja = require('./cards-loja.cjs')
Object.assign(CARDS, loja({ RAIZ, u }))
const FONTES = `@font-face{font-family:F;font-weight:700;src:url(${u(`${RAIZ}/public/fonts/playfair-700.woff2`, 'font/woff2')})}@font-face{font-family:F;font-weight:700;font-style:italic;src:url(${u(`${RAIZ}/public/fonts/playfair-700i.woff2`, 'font/woff2')})}`
const LOJA = new Set(Object.keys(loja({ RAIZ, u })))
;(async () => {
  const pedidos = process.argv.slice(2), lista = Object.entries(CARDS).filter(([n]) => !pedidos.length || pedidos.includes(n))
  fs.mkdirSync(SAIDA, { recursive: true }); const tmp = fs.mkdtempSync('/tmp/cards-')
  require('esbuild').buildSync({ entryPoints: [`${__dirname}/produto3d.js`], bundle: true, minify: true, outfile: `${tmp}/p3.js` })
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
  const um = async ([n, [t, s, h]]) => {
    const p = await b.newPage({ viewport: { width: 800, height: 460 } })
    await p.setContent(`<style>${CSS}${LOJA.has(n) ? FONTES + loja.css : ''}</style><img class=bg data-t="${t},#a63cff,${s}">${h}`)
    await p.addScriptTag({ path: `${RAIZ}/scripts/nichos/texturas.js` })
    if (h.includes('data-p')) await p.addScriptTag({ path: `${tmp}/p3.js` })
    await p.evaluate(async () => {
      await Promise.all(['italic 40px D', '700 20px M'].map((f) => document.fonts.load(f)))
      for (const i of document.querySelectorAll('[data-t]')) { const [t, c, s] = i.dataset.t.split(','); i.src = window.textura(t, c, +s, Math.max(i.offsetWidth, 200), Math.max(i.offsetHeight, 200)); await i.decode() }
      for (const i of document.querySelectorAll('[data-p]')) { i.src = await window.produto(JSON.parse(i.dataset.p)); await i.decode() }
      await document.fonts.ready
    })
    await p.screenshot({ path: `${tmp}/${n}.png` }); await p.close()
  }
  while (lista.length) await Promise.all(lista.splice(0, 5).map(um))
  await b.close()
  execFileSync('python3', ['-I', '-c', "import glob,os,sys\nfrom PIL import Image\nfor f in glob.glob(sys.argv[1]+'/*.png'): Image.open(f).convert('RGB').save(sys.argv[2]+'/'+os.path.basename(f)[:-4]+'.webp',quality=74,method=6)", tmp, SAIDA]); fs.rmSync(tmp, { recursive: true }); console.log('cards prontos')
})()
