import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

/** No `npm run dev`: /app/ abre o app (public/app) e /app-trava.js entrega o código-fonte da trava. */
const travaNoDev = (): Plugin => ({
  name: 'trava-no-dev',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (req.url === '/app-trava.js') req.url = '/src/trava.ts'
      else if (req.url === '/app' || req.url?.startsWith('/app/?') || req.url === '/app/') req.url = '/app/index.html'
      next()
    })
  },
})

/**
 * Depois do build, conserta o app em /app/ pra ele abrir SEM internet:
 * - o sw.js original repete arquivos na lista e isso derruba o modo offline;
 * - a trava de acesso também precisa ficar guardada no aparelho.
 * E confere se os códigos dentro do app estão autorizados na política de segurança (vercel.json).
 */
const appOffline = (): Plugin => {
  let trava: string[] = []
  return {
    name: 'app-offline',
    apply: 'build',
    writeBundle(_o, bundle) {
      const visto = new Set<string>()
      const seguir = (f: string) => {
        const c = bundle[f]
        if (visto.has(f) || c?.type !== 'chunk') return
        visto.add(f)
        c.imports.forEach(seguir)
      }
      seguir('app-trava.js')
      trava = [...visto]
    },
    closeBundle() {
      const dist = resolve(__dirname, 'dist')
      const sw = resolve(dist, 'app/sw.js')
      if (!existsSync(sw) || !trava.length) return
      const ler = (f: string) => readFileSync(resolve(dist, f))
      const txt = readFileSync(sw, 'utf8')
      const lista = txt.match(/precacheAndRoute\(\[(.*?)\]/s)
      if (!lista) throw new Error('sw.js do app mudou de formato: confira o plugin app-offline no vite.config.ts')
      const urls = [...new Set([...lista[1].matchAll(/url:"([^"]+)"/g)].map((m) => m[1]))]
      const itens = [
        ...urls.map((u) => ({ url: u, revision: hash256(ler(`app/${u}`)) })),
        ...trava.map((f) => ({ url: `../${f}`, revision: hash256(ler(f)) })),
      ]
      writeFileSync(sw, txt.replace(lista[0], () => `precacheAndRoute(${JSON.stringify(itens)}`))

      const csp = readFileSync(resolve(__dirname, 'vercel.json'), 'utf8')
      for (const h of codigosDoApp(ler('app/index.html').toString()))
        if (!csp.includes(h)) throw new Error(`O app mudou: rode scripts/instalar-app.py pra atualizar a segurança (falta ${h})`)
    },
  }
}
const hash256 = (b: Buffer) => createHash('sha256').update(b).digest('hex').slice(0, 20)
const codigosDoApp = (html: string) =>
  [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => `sha256-${createHash('sha256').update(m[1]).digest('base64')}`)

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), travaNoDev(), appOffline()],
  build: {
    target: 'es2020',
    cssMinify: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        entrar: resolve(__dirname, 'entrar/index.html'),
        conta: resolve(__dirname, 'conta/index.html'),
        guia: resolve(__dirname, 'guia/index.html'),
        estudantes: resolve(__dirname, 'estudantes/index.html'),
        connect: resolve(__dirname, 'connect/index.html'),
        privacidade: resolve(__dirname, 'privacidade/index.html'),
        admin: resolve(__dirname, 'admin/index.html'),
        trava: resolve(__dirname, 'src/trava.ts'), // trava do app (/app/), sai com nome fixo
      },
      output: {
        entryFileNames: (chunk) => (chunk.name === 'trava' ? 'app-trava.js' : 'assets/[name]-[hash].js'),
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react'
          if (id.includes('node_modules/@supabase')) return 'supabase'
        },
      },
    },
  },
})
