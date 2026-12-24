/* Grava o uso do sistema: guarda os quadros da tela, e num arquivo separado o que aconteceu (câmera, clique, legenda).
   A montagem (câmera se aproximando, legendas, cursor) é feita depois por montar.py.
   Uso: node scripts/video/gravar.cjs ROTEIRO PASTA_SAIDA */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path')
const [, , NOME, OUT] = process.argv, R = require(path.resolve(__dirname, `roteiro-${NOME}.cjs`))
const w = (ms) => new Promise((r) => setTimeout(r, ms)), RAIZ = path.resolve(__dirname, '../..')
const MESA = R.largo, u = (f, t) => `data:${t};base64,${fs.readFileSync(`${RAIZ}/${f}`).toString('base64')}`
;(async () => {
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true })
  const b = await chromium.launch(), vp = MESA ? { width: 1216, height: 570 } : { width: 390, height: 792 }, D = MESA ? 2 : 2.4
  const c = await b.newContext({ viewport: vp, deviceScaleFactor: D, ...(R.estado && fs.existsSync(R.estado) ? { storageState: R.estado } : {}) })
  const p = await c.newPage(); p.setDefaultTimeout(3500)
  await p.goto(R.url); await p.waitForTimeout(2000); await p.evaluate(() => { window.confirm = () => true })
  const ev = [], q = [], agora = () => Date.now() / 1000, E = (tipo, x = {}) => ev.push({ t: agora(), tipo, ...x })
  const cdp = await c.newCDPSession(p)
  cdp.on('Page.screencastFrame', (f) => { const n = String(q.length).padStart(5, '0'); fs.writeFileSync(`${OUT}/${n}.jpg`, Buffer.from(f.data, 'base64')); q.push([n, f.metadata.timestamp]); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}) })
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: Math.ceil(vp.width * D), maxHeight: Math.ceil(vp.height * D) })
  await w(400)
  const caixa = async (l) => { await l.scrollIntoViewIfNeeded(); const x = await l.boundingBox(); if (!x) throw new Error('sem posição'); return x }
  const k = {
    p, w, E, MESA, legendas: [],
    leg: (t) => { k.legendas.push(t); E('leg', { i: k.legendas.length - 1 }) },
    zoom: async (l, z) => { const x = l ? (typeof l.x === 'number' ? l : await caixa(l)) : null; E('cam', x ? { x: x.x + (x.width > vp.width / z ? vp.width / z / 2 - 24 : x.width / 2), y: x.y + x.height / 2, z } : { x: vp.width / 2, y: vp.height / 2, z: 1 }) },
    ir: async (l) => { const x = await caixa(l); E('cur', { x: x.x + x.width / 2, y: x.y + Math.min(x.height / 2, 40) }); await w(MESA ? 480 : 260) },
    toca: async (l, d = 500) => { await k.ir(l); E('clique'); await l.click(); await w(d) },
    escreve: async (l, t, v = 45) => { await k.toca(l, 120); for (const x of t) { await l.pressSequentially(x); await w(v) } await w(200) },
    corte: async (f) => { E('corta'); await f(); E('volta') },
    passo: async (n, f) => { try { await f() } catch (e) { console.log('PROBLEMA em', n, e.message.slice(0, 900)); await p.screenshot({ path: `${OUT}/erro-${n}.png` }) } },
  }
  E('inicio'); await R.filme(k); E('fim'); await w(200); await cdp.send('Page.stopScreencast')
  // legendas e telas de abertura e fecho viram imagem
  const RE = R.reels, W = MESA ? 1600 : RE ? 1080 : 720, H = MESA ? 900 : RE ? 1920 : 1578, LH = MESA ? 144 : RE ? 200 : 226, F = `<style>@font-face{font-family:D;src:url(${u('public/fonts/archivo-black.woff2', 'font/woff2')})}@font-face{font-family:M;font-weight:200 800;src:url(${u('public/fonts/manrope.woff2', 'font/woff2')})}*{margin:0;box-sizing:border-box}body{width:${W}px;font-family:M;overflow:hidden}h1,h2{font:italic 400 48px/1.04 D;font-synthesis:style;text-transform:uppercase;letter-spacing:-.015em;text-wrap:balance}</style>`
  const g = await b.newPage({ viewport: { width: W, height: H } })
  const foto = async (html, arq, clip, vazado) => { await g.setContent(F + html); await g.evaluate(() => document.fonts.ready); await g.screenshot({ path: `${OUT}/${arq}`, clip, omitBackground: !!vazado }) }
  for (const [i, t] of k.legendas.entries()) await foto(`<body style="background:transparent;color:#fff"><div style="height:${LH}px;display:grid;align-items:center;${MESA ? 'padding:0 200px 0 46px' : 'padding:14px 34px 0;text-align:center'}"><h1 style="font-size:${MESA ? 50 : RE ? 68 : 52}px">${t}</h1></div>`, `leg${i}.png`, { x: 0, y: 0, width: W, height: LH }, true)
  const miolo = (x, cor) => `<div style="height:${H}px;display:grid;place-content:center;justify-items:center;text-align:center;padding:0 ${MESA ? 200 : 50}px">${x}<div style="color:${cor}"></div></div>`
  await foto(`<body style="background:#0b0b0d;color:#fff">${miolo(`<img src="${u('public/img/ebm-simbolo.svg', 'image/svg+xml')}" style="width:${MESA ? 330 : 380}px"><h2 style="font-size:${MESA ? 104 : 92}px;margin-top:34px">${R.abre[0]}</h2><p style="font-size:${MESA ? 36 : 38}px;font-weight:600;color:#c9cbd1;margin-top:22px;line-height:1.35">${R.abre[1]}</p>`)}`, 'abre.png', { x: 0, y: 0, width: W, height: H })
  await foto(`<body style="background:#edebe6;color:#0b0b0d">${miolo(`<h2 style="font-size:${MESA ? 92 : 84}px">${R.fecha[0]}</h2><p style="font-size:${MESA ? 36 : 38}px;font-weight:700;color:#3a3a40;margin-top:28px;line-height:1.35">${R.fecha[1]}</p><p style="font-size:${MESA ? 28 : 30}px;font-weight:800;margin-top:${MESA ? 60 : 90}px">EBM Studio</p>`)}`, 'fecha.png', { x: 0, y: 0, width: W, height: H })
  await foto(`<body style="background:transparent"><svg viewBox="-3 -3 30 30" width="58"><path d="M3 2l7 19 2.6-7.4L20 11z" fill="#0b0b0d" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>`, 'seta.png', { x: 0, y: 0, width: 58, height: 58 }, true)
  await foto(`<body style="background:transparent"><img src="${u('public/img/ebm-simbolo.svg', 'image/svg+xml')}" style="width:140px">`, 'logo.png', { x: 0, y: 0, width: 140, height: 90 }, true)
  fs.writeFileSync(`${OUT}/tudo.json`, JSON.stringify({ largo: !!MESA, reels: !!R.reels, vp, q, ev })); console.log(NOME, q.length, 'quadros', (ev.at(-1).t - ev[0].t).toFixed(1), 's')
  await b.close()
})().catch((e) => { console.log('FALHOU', e.message.slice(0, 300)); process.exit(1) })
