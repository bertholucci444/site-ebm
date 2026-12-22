/* Gera as artes de exemplo dos nichos em public/img/nichos/ (precisa de Playwright e Python com Pillow).
   Uso: node scripts/nichos/gerar.cjs [id-do-nicho]
   Textos e cores: dados.cjs · Texturas: texturas.js */
const { chromium } = require('playwright')
const fs = require('fs')
const path = require('path')
const { execFileSync } = require('child_process')
const RAIZ = path.resolve(__dirname, '../..')
const SAIDA = `${RAIZ}/public/img/nichos`
const nichos = require('./dados.cjs')
const b64 = (f) => fs.readFileSync(`${RAIZ}/public/fonts/${f}`).toString('base64')
const FONTES = `@font-face{font-family:A;src:url(data:font/woff2;base64,${b64('archivo-black.woff2')})}@font-face{font-family:M;src:url(data:font/woff2;base64,${b64('manrope.woff2')});font-weight:200 800}`

const CSS = (n) => `${FONTES}
*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1350px;position:relative;overflow:hidden;background:#0c0c0e;color:#f3f1ec;font-family:M;--c:${n.cor};--sc:${n.escura ? '#0c0c0e' : '#fff'}}
h1{font:italic 400 100px/.95 A;font-synthesis:style;text-transform:uppercase;letter-spacing:-.025em}h1 b{font-weight:400;color:var(--c)}
.topo{position:absolute;left:64px;right:64px;top:62px;display:flex;justify-content:space-between;align-items:center;font-size:24px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;z-index:5;opacity:.75}
.sig{font:italic 400 44px/1 A;font-synthesis:style;letter-spacing:-.03em;opacity:1}.sig i{display:inline-block;width:12px;height:12px;border-radius:50%;background:var(--c);margin-left:5px}
.pe{position:absolute;left:0;right:0;bottom:58px;text-align:center;font-size:26px;font-weight:600;letter-spacing:.03em;opacity:.6;z-index:5}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.vel{position:absolute;inset:0}
.t{position:absolute;left:64px;right:64px;z-index:3}.s{font-size:40px;font-weight:600;line-height:1.35;margin-top:30px;color:#e4e2dc}
.claro{background:#eceae5;color:#0c0c0e}.brilho{text-shadow:0 0 44px color-mix(in srgb,var(--c) 55%,transparent)}
.grao{position:absolute;inset:0;opacity:.10;mix-blend-mode:overlay;z-index:4;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E")}`

const h = (q) => q.replace(/\*(.+?)\*/g, '<b>$1</b>')
// tamanho da letra: a maior palavra tem que caber na largura
const tam = (q, max, larg = 952) => Math.round(Math.min(max, larg / (Math.max(...q.replace(/\*/g, '').split(' ').map((w) => w.length)) * 0.79)))
const T = (q, max, larg, cl = '') => `<h1 class="${cl}" style="font-size:${tam(q, max, larg)}px">${h(q)}</h1>`

const tipos = {
  foto: (n, [tx, sem, t, s, pos]) => `<img class=bg data-t="${tx}" data-s="${sem}"><div class=vel style="background:linear-gradient(${pos ? '0deg' : '180deg'},rgba(8,8,10,.94) 8%,rgba(8,8,10,.62) 38%,transparent 68%)"></div><div class=t style="${pos ? 'bottom:190px' : 'top:180px'}">${T(t, pos ? 176 : 132, 952, 'brilho')}${s ? `<p class=s>${s}</p>` : ''}</div>`,
  claro: (n, [t]) => `<div class="vel claro"></div><div class=t style="color:#0c0c0e;top:0;bottom:0;display:flex;align-items:center"><div>${T(t, 136).replace(/<b>/g, n.escura ? `<b style="color:#0c0c0e;background:var(--c);padding:0 .12em;margin-left:-.12em;box-decoration-break:clone;-webkit-box-decoration-break:clone">` : '<b>')}</div></div>`,
  cor: (n, [t, s]) => `<div class=vel style="background:var(--c)"></div><div class=t style="color:var(--sc);top:0;bottom:0;display:flex;flex-direction:column;justify-content:center">${T(t, 158).replace(/<b>/g, '<b style="color:transparent;-webkit-text-stroke:5px var(--sc);letter-spacing:0">')}<p class=s style="color:var(--sc)">${s}</p></div>`,
  arvore: (n, [q, ramos]) => {
    const Y = [420, 850]
    return `<svg class=vel viewBox="0 0 1080 1350"><g fill="none" stroke="${n.cor}" stroke-width="7"><path d="M100 430V${Y[1] + 60}M100 ${Y[0] + 60}H190M100 ${Y[1] + 60}H190"/></g></svg><div class=t style="top:210px"><h1 style="white-space:nowrap;font-size:${Math.min(104, Math.round(952 / (q.length * 0.72)))}px">${q}</h1></div>` + ramos.map(([a, r, bom], i) => `<div class=t style="top:${Y[i]}px;left:215px"><h1 style="font-size:${tam(a, 76, 800)}px;opacity:${bom ? 1 : 0.55}">${a}</h1><div style="display:flex;align-items:center;gap:24px;margin-top:26px"><svg width="74" height="60" viewBox="0 0 74 60"><path d="M4 0V34H66M50 18l16 16-16 16" fill="none" stroke="${bom ? n.cor : '#6d6d74'}" stroke-width="7"/></svg>${T(r, bom ? 124 : 92, 720, bom ? 'brilho' : '').replace('<h1', '<h1 data-x').replace('style="', `style="color:${bom ? n.cor : '#7d7d85'};${bom ? '' : 'text-decoration:line-through 9px;'}`)}</div></div>`).join('')
  },
  lista: (n, [t, itens]) => `<div class=vel style="background:radial-gradient(700px 560px at 96% 10%,color-mix(in srgb,var(--c) 26%,transparent),transparent)"></div><div class=t style="top:180px">${T(t, 104)}</div><div class=t style="top:500px">${itens.map(([a, d], i) => `<div style="display:flex;gap:40px;align-items:center;border-top:2px solid #2b2b31;height:222px"><span style="font:italic 400 54px/104px A;font-synthesis:style;width:104px;height:104px;flex:none;border-radius:50%;text-align:center;background:var(--c);color:var(--sc);box-shadow:0 0 60px -6px var(--c)">${i + 1}</span><div><h1 style="font-size:${tam(a, 56, 780)}px">${a}</h1><p style="font-size:35px;font-weight:500;color:#b4b3b0;margin-top:14px;line-height:1.25">${d}</p></div></div>`).join('')}</div>`,
  papo: (n, [t, falas]) => `<div class=vel style="background:radial-gradient(760px 620px at 50% 66%,color-mix(in srgb,var(--c) 20%,transparent),transparent)"></div><div class=t style="top:180px">${T(t, 112)}</div><div class=t style="top:530px;display:flex;flex-direction:column;gap:26px">${falas.map(([eu, f]) => `<p style="align-self:${eu ? 'flex-end' : 'flex-start'};max-width:820px;font-size:50px;font-weight:700;line-height:1.25;padding:32px 44px;border-radius:44px;border-bottom-${eu ? 'right' : 'left'}-radius:10px;background:${eu ? 'var(--c)' : '#232328'};color:${eu ? 'var(--sc)' : '#fff'}">${f}</p>`).join('')}</div>`,
  anel: (n, [g, t, s]) => `<svg class=vel viewBox="0 0 1080 1350"><defs><filter id=g x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="26"/></filter></defs><g fill="none" stroke="${n.cor}" transform="rotate(-16 540 560)"><ellipse cx="540" cy="560" rx="450" ry="235" stroke-width="30" filter="url(#g)" opacity=".85"/><ellipse cx="540" cy="560" rx="450" ry="235" stroke-width="13"/></g></svg><div class=t style="top:${560 - tam(g, 330, 800) / 2}px;text-align:center"><h1 style="font-size:${tam(g, 330, 800)}px;line-height:1;text-shadow:0 12px 50px #000">${g}</h1></div><div class=t style="top:890px;text-align:center">${T(t, 98)}<p class=s>${s}</p></div>`,
  fita: (n, [tx, sem, linhas, t]) => `<img class=bg data-t="${tx}" data-s="${sem}"><div class=vel style="background:linear-gradient(180deg,rgba(8,8,10,.25),rgba(8,8,10,.1) 40%,rgba(8,8,10,.92) 88%)"></div><div class=t style="top:210px;display:flex;flex-direction:column;align-items:flex-start;gap:14px">${linhas.map((l, i) => `<span style="background:var(--c);color:var(--sc);font-weight:800;font-size:66px;line-height:1.12;padding:10px 26px 14px;margin-left:${[0, 90, 34][i]}px">${l}</span>`).join('')}</div><div class=t style="bottom:190px">${T(t, 138)}</div>`,
}

const arte = (n, [tipo, ...d]) => {
  const cor = { claro: '#0c0c0e', cor: 'var(--sc)' }[tipo] || '#fff'
  return `<style>${CSS(n)}</style>${tipos[tipo](n, d)}<div class=grao></div><div class=topo style="color:${cor}"><span>${n.marca}</span><span class=sig>${n.sigla}<i style="${tipo === 'cor' ? 'background:var(--sc)' : ''}"></i></span></div><div class=pe style="color:${cor}">@${n.user}</div>`
}
const perfil = (n) => `<style>${CSS(n)}body{width:400px;height:400px}</style><svg class=vel viewBox="0 0 400 400"><defs><filter id=g x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter></defs><g fill="none" stroke="${n.cor}" transform="rotate(-18 200 200)"><ellipse cx="200" cy="200" rx="164" ry="104" stroke-width="13" filter="url(#g)"/><ellipse cx="200" cy="200" rx="164" ry="104" stroke-width="7"/></g></svg><h1 style="position:absolute;inset:0;text-align:center;line-height:392px;font-size:${{ 1: 190, 2: 150, 3: 116 }[n.sigla.length]}px;text-shadow:0 4px 22px #000">${n.sigla}</h1>`

;(async () => {
  fs.mkdirSync(SAIDA, { recursive: true })
  const so = process.argv[2]
  const b = await chromium.launch()
  const fila = nichos.filter((n) => !so || n.id === so).flatMap((n) => [...n.artes.map((a, i) => ({ n, html: arte(n, a), nome: `${n.id}-${i + 1}`, w: 1080, h: 1350 })), { n, html: perfil(n), nome: `${n.id}-perfil`, w: 400, h: 400 }])
  const tmp = fs.mkdtempSync('/tmp/nichos-')
  await Promise.all(Array.from({ length: 4 }, async () => {
    const pg = await b.newPage()
    for (let t; (t = fila.shift()); ) {
      await pg.setViewportSize({ width: t.w, height: t.h })
      await pg.setContent(t.html)
      await pg.addScriptTag({ path: `${__dirname}/texturas.js` })
      await pg.evaluate(async (cor) => {
        for (const i of document.querySelectorAll('img[data-t]')) { i.src = window.textura(i.dataset.t, cor, +i.dataset.s); await i.decode() }
        await document.fonts.ready
      }, t.n.cor)
      await pg.screenshot({ path: `${tmp}/${t.nome}.png` })
    }
  }))
  await b.close()
  const limpo = (t) => t.replace(/\*/g, '')
  const titulo = ([tipo, ...d]) => limpo({ foto: d[2], fita: d[3], anel: `${d[0]}: ${d[1]}` }[tipo] ?? d[0])
  fs.writeFileSync(`${RAIZ}/src/data/nichos-artes.json`, JSON.stringify(Object.fromEntries(nichos.map((n) => [n.id, n.artes.map(titulo)])), null, 1) + '\n')
  execFileSync('python3', ['-I', '-c', `
import glob,os,sys
from PIL import Image
for f in glob.glob(sys.argv[1]+'/*.png'):
    im=Image.open(f).convert('RGB'); n=os.path.basename(f)[:-4]
    for s,w,q in ([('',160,84)] if n.endswith('perfil') else [('-240',240,80),('-full',1080,80)]):
        im.resize((w,round(im.height*w/im.width)),Image.LANCZOS).save(f'{sys.argv[2]}/{n}{s}.webp',quality=q,method=6)
`, tmp, SAIDA])
  fs.rmSync(tmp, { recursive: true })
  console.log('artes geradas em', SAIDA)
})()
