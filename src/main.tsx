import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './index.css'

// marca que o JS está ativo (as animações de entrada só escondem elementos nesse caso)
document.documentElement.classList.add('js')

const raiz = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)
// publicado: o HTML já vem montado (scripts/montar-html.mjs) e o React só assume; no dev: monta do zero
if (raiz.firstElementChild) hydrateRoot(raiz, app)
else createRoot(raiz).render(app)
