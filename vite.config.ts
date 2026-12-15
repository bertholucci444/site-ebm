import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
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

export default defineConfig({
  base: './', // caminhos relativos: funciona em qualquer endereço ou subpasta
  plugins: [react(), tailwindcss(), travaNoDev()],
  build: {
    target: 'es2020',
    cssMinify: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        entrar: resolve(__dirname, 'entrar/index.html'),
        conta: resolve(__dirname, 'conta/index.html'),
        admin: resolve(__dirname, 'admin/index.html'),
        trava: resolve(__dirname, 'src/trava.ts'), // trava do app (/app/), sai com nome fixo
      },
      output: {
        entryFileNames: (chunk) => (chunk.name === 'trava' ? 'app-trava.js' : 'assets/[name]-[hash].js'),
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react'
          if (id.includes('node_modules/gsap') || id.includes('node_modules/lenis')) return 'motion'
          if (id.includes('node_modules/@supabase')) return 'supabase'
        },
      },
    },
  },
})
