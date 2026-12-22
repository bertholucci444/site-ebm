// Depois do build: coloca a página principal já montada dentro do dist/index.html.
// A pessoa vê o texto na hora (sem esperar o JavaScript) e o Google lê tudo.
import { readFileSync, writeFileSync } from 'node:fs'
import { createElement, StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const vite = await createServer({ mode: 'production', appType: 'custom', logLevel: 'error', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true } })
try {
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx')
  const html = renderToString(createElement(StrictMode, null, createElement(App)))
  const arq = 'dist/index.html'
  const vazio = '<div id="root"></div>'
  const pagina = readFileSync(arq, 'utf8')
  if (!pagina.includes(vazio)) throw new Error('não achei o lugar da página no dist/index.html')
  // estilos dentro do próprio HTML: um pedido a menos antes de aparecer a página
  const comEstilo = pagina.replace(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/, (_, css) => `<style>${readFileSync(`dist/${css}`, 'utf8')}</style>`)
  if (comEstilo === pagina) throw new Error('não achei o CSS no dist/index.html')
  writeFileSync(arq, comEstilo.replace(vazio, () => `<div id="root">${html}</div>`))
  console.log(`página montada no HTML (${Math.round(html.length / 1024)} KB)`)
} finally {
  await vite.close()
}
