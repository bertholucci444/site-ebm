/* Cenas animadas do Reels "Tenho uma loja": hoje x com a EBM (abertura, pasta ab) e o que muda + convite (fecho, pasta fe).
   Uso: node scripts/video/cenas-loja.cjs PASTA   (depois de gravar.cjs loja PASTA) */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path')
const OUT = process.argv[2], TESTE = process.argv[3]?.split(',').map(Number), RAIZ = path.resolve(__dirname, '../..')
const u = (f, t) => `data:${t};base64,${fs.readFileSync(`${RAIZ}/${f}`).toString('base64')}`, webp = (n) => u(`public/img/nichos/${n}.webp`, 'image/webp')
const SVG = u('public/img/ebm-simbolo.svg', 'image/svg+xml')
const css = `<style>@font-face{font-family:D;src:url(${u('public/fonts/archivo-black.woff2', 'font/woff2')})}@font-face{font-family:M;font-weight:200 800;src:url(${u('public/fonts/manrope.woff2', 'font/woff2')})}
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;background:#0b0b0d;color:#fff;font-family:M;overflow:hidden;position:relative}
.c{position:absolute;inset:0;opacity:0}.h{font:italic 400 104px/1 D;font-synthesis:style;text-transform:uppercase;letter-spacing:-.025em}
.meio{display:grid;place-content:center;justify-items:center;text-align:center;padding:0 70px}
.rot{position:absolute;left:0;right:0;top:170px;text-align:center}.rot small{display:block;font:700 44px M;color:#d5d7dc;margin-top:16px;text-transform:none;letter-spacing:0}
.f{position:absolute;left:160px;top:440px;width:760px;height:1150px;border-radius:64px;border:3px solid #3a3b42;background:#0c0c0e;overflow:hidden}
.p{position:absolute;inset:0;background:#0c0c0e}.p>b{display:block;text-align:center;font:800 30px M;padding:30px 0 18px}.cab{display:flex;gap:32px;align-items:center;padding:0 40px;height:170px}.cab img,.cab i{width:150px;height:150px;border-radius:50%;flex:none}
.cab b{font:800 34px M}.cab p{font:500 27px/1.4 M;color:#d5d7dc}.g{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-top:34px}.g>*{width:100%;height:292px;display:grid;place-items:center;text-align:center;overflow:hidden;object-fit:cover}
.sel{position:absolute;padding:20px 30px;border-radius:18px;font:800 38px/1.15 M;box-shadow:0 20px 50px #000a}
.nota{position:absolute;left:0;right:0;top:1618px;text-align:center;font:600 26px M;color:#8f9098}
.l{position:absolute;left:80px;right:80px;height:250px}.l s{display:block;font:700 44px M;color:#8f9098;text-decoration-thickness:4px;text-decoration-color:#e0483f}.l b{display:block;font:800 62px/1.08 M;letter-spacing:-.03em;margin-top:14px}
</style>`
const serif = "'Liberation Serif',serif", ruim = [
  `<div style="background:#ffe600;color:#e00;font:700 47px/1 ${serif};text-shadow:2px 2px #000">PROMO<br>ÇÃO!!!</div>`,
  `<div style="background:radial-gradient(circle at 45% 60%,#6b4a2c,#2a1c12 45%,#120d09 75%);filter:blur(3px)"></div>`,
  `<div style="background:linear-gradient(135deg,#ff7ad9,#8ad4ff,#fff59a);color:#5b2bd1;font:italic 700 54px/1 ${serif}">Bom<br>dia!</div>`,
  `<div style="background:#fff;color:#222;font:15px/1.25 'Liberation Sans',sans-serif;padding:14px;text-align:left">Boa noite clientes e amigos, viemos por meio deste post avisar que hoje estaremos abertos normalmente a partir das 18h, venham conhecer nosso cardápio, temos várias opções, qualquer dúvida é só chamar no direct ou no telefone, agradecemos a preferência de todos</div>`,
  `<div style="background:#0a7d2c;color:#fff;font:700 50px 'Liberation Mono',monospace">ABERTO</div>`,
  `<div style="background:radial-gradient(circle at 60% 40%,#8a8478,#4a463f 50%,#2b2925);filter:blur(4px)"></div>`,
  `<div style="background:#0033cc;color:#ff0;font:700 44px/1.05 'Liberation Sans',sans-serif">CHAMA<br>NO ZAP</div>`,
  `<div style="background:radial-gradient(circle at 50% 70%,#7a3f22,#1d120b 60%);filter:blur(3px)"></div>`,
  `<div style="background:#eee;color:#c0c;font:italic 40px/1.1 ${serif}">Sextou<br>galera</div>`]
const boas = [1, 2, 3, 5, 4, 6, 7, 8, 9].map((n) => `<img src="${webp(`hamburgueria-${n}-full`)}">`)
const AB = `${css}<body>
<div class="c meio" id=a1><div class=h id=a1a>Sua loja<br>é boa.</div><div class=h id=a1b style="margin-top:60px;font-size:84px;color:#b45cff">O seu Instagram<br>mostra isso?</div></div>
<div class=c id=a2>
  <div class="rot h" id=hoje>Hoje<small>Post feito na correria</small></div>
  <div class="rot h" id=ebm style="color:#b45cff">Com a EBM<small>Tudo com a mesma cara</small></div>
  <div class=f><div class=p><b>brasa42.burger</b><div class=cab><i style="background:#55565f"></i><div><b>brasa 42</b><p>hamburgueria<br>aberto todos os dias</p></div></div><div class=g>${ruim.join('')}</div></div>
  <div class=p id=novo><b>brasa42.burger</b><div class=cab><img src="${webp('hamburgueria-perfil')}"><div><b>Brasa 42</b><p>Smash na brasa, sem frescura 🔥<br>Entrega e retirada · 18h às 23h<br>👇 Peça pelo WhatsApp</p></div></div><div class=g>${boas.join('')}</div></div></div>
  <div id=risco style="position:absolute;top:410px;height:1210px;width:10px;border-radius:5px;background:#fff;box-shadow:0 0 50px #a63cff"></div>
  <div class=sel id=s1 style="left:70px;top:900px;background:#e0483f;transform-origin:0 50%">Cada post de um jeito</div>
  <div class=sel id=s4 style="right:50px;top:1420px;background:#edebe6;color:#0b0b0d">Dá vontade de pedir</div>
  <div class=nota>Marca de exemplo, criada pela EBM</div>
</div>
<script>
const an=(id,k,t,d=450,e='cubic-bezier(.2,.8,.2,1)')=>document.getElementById(id).animate(k,{delay:t,duration:d,easing:e,fill:'both'}),
some=(id,t)=>document.getElementById(id).animate([{opacity:0}],{delay:t,duration:220,fill:'forwards'}),
sobe=[{opacity:0,transform:'translateY(50px)'},{opacity:1,transform:'none'}],pula=[{opacity:0,transform:'scale(.6) rotate(-6deg)'},{opacity:1,transform:'scale(1) rotate(-3deg)'}]
an('a1',[{opacity:1},{opacity:1}],0,10);an('a1a',[{opacity:1},{opacity:1}],0,10);an('a1b',sobe,700);some('a1',2000)
an('a2',[{opacity:0},{opacity:1}],2150,200);an('hoje',sobe,2150);an('s1',pula,2650)
for(const i of['hoje','s1'])some(i,3900)
an('novo',[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],4000,800,'cubic-bezier(.6,0,.2,1)')
an('risco',[{left:'155px',opacity:0},{left:'160px',opacity:1,offset:.02},{left:'910px',opacity:1,offset:.98},{left:'915px',opacity:0}],4000,800,'cubic-bezier(.6,0,.2,1)')
an('ebm',sobe,4150);an('s4',pula,5000)
</script>`
const linha = (id, y, a, b) => `<div class=l id=${id} style="top:${y}px"><s>${a}</s><b>${b}</b></div>`
const FE = `${css}<body>
<div class=c id=b1><div class=h style="position:absolute;left:80px;top:250px;font-size:112px">O que<br><span style="color:#b45cff">muda</span></div>
${linha('l1', 600, 'Arte feita na correria', 'Arte pronta pra postar')}${linha('l2', 870, 'Cada post de um jeito', 'Tudo com a cara da sua loja')}${linha('l3', 1140, 'Cliente sem entender o que você vende', 'Cliente entende e chama')}</div>
<div class="c meio" id=b2 style="background:#edebe6;color:#0b0b0d"><div class=h style="font-size:108px">Sua loja<br>merece<br>aparecer</div><p style="font:700 46px/1.35 M;margin-top:56px;color:#3a3a40">Entra no site e toca em<br><b style="color:#0b0b0d;font-weight:800">“Tenho uma loja”</b></p><p style="font:800 46px M;margin-top:56px;background:#0b0b0d;color:#fff;padding:26px 44px;border-radius:24px">site-ebm.vercel.app</p><p style="font:800 42px M;margin-top:44px">@ebm.studioo</p></div>
<script>
const an=(id,k,t,d=450)=>document.getElementById(id).animate(k,{delay:t,duration:d,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'}),sobe=[{opacity:0,transform:'translateY(50px)'},{opacity:1,transform:'none'}]
an('b1',[{opacity:1},{opacity:1}],0,10);an('l1',sobe,300);an('l2',sobe,1200);an('l3',sobe,2100);an('b2',[{opacity:0},{opacity:1}],4300,250)
</script>`
;(async () => {
  const b = await chromium.launch()
  const faz = async (html, pasta, seg) => {
    const n = Math.round(seg * 30); fs.rmSync(`${OUT}/${pasta}`, { recursive: true, force: true }); fs.mkdirSync(`${OUT}/${pasta}`, { recursive: true })
    const quais = TESTE ? TESTE.map((s) => Math.round(s * 30)).filter((i) => i < n) : Array.from({ length: n }, (_, i) => i); let k = 0
    await Promise.all(Array.from({ length: TESTE ? 1 : 3 }, async () => {
      const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); await p.setContent(html); await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode())); document.getAnimations().forEach((a) => a.pause()) })
      while (k < quais.length) { const i = quais[k++]; await p.evaluate((t) => document.getAnimations().forEach((a) => (a.currentTime = t)), (i * 1000) / 30); await p.screenshot({ path: `${OUT}/${pasta}/${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 93 }) }
    }))
  }
  await Promise.all([faz(AB, 'ab', 6.8), faz(FE, 'fe', 8)]); await b.close(); console.log('cenas prontas')
})().catch((e) => { console.log('FALHOU', e.message.slice(0, 300)); process.exit(1) })
