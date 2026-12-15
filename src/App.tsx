import { useEffect } from 'react'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Services } from './components/Services'
import { Packages } from './components/Packages'
import { AppFinancas } from './components/AppFinancas'
import { Payment } from './components/Payment'
import { Guide } from './components/Guide'
import { Portfolio } from './components/Portfolio'
import { HowItWorks } from './components/HowItWorks'
import { About } from './components/About'
import { Faq } from './components/Faq'
import { FinalCta } from './components/FinalCta'
import { Footer } from './components/Footer'
import { WhatsFloat } from './components/WhatsFloat'
import { Cursor } from './components/Cursor'
import { CartDrawer, CartFloat } from './components/CartDrawer'
import { CartProvider } from './lib/cart'
import { gsap, initSmoothScroll, ScrollTrigger, scrollToHash } from './lib/motion'
import { prefersReducedMotion } from './lib/device'

export default function App() {
  useEffect(() => {
    const lenis = initSmoothScroll()

    // links internos (#secao) com rolagem suave
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#"]') as HTMLAnchorElement | null
      if (!a || e.defaultPrevented) return
      const href = a.getAttribute('href')!
      if (href.length < 2) return
      e.preventDefault()
      scrollToHash(href)
    }
    document.addEventListener('click', onClick)

    // elementos com data-reveal entram com stagger ao rolar
    let batch: ScrollTrigger[] = []
    if (!prefersReducedMotion()) {
      batch = ScrollTrigger.batch('[data-reveal]', {
        start: 'top 90%',
        once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08, overwrite: true }),
      })
    }
    // recalcula posições depois que fontes e imagens carregam
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)

    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('load', refresh)
      batch.forEach((b) => b.kill())
      lenis?.destroy()
    }
  }, [])

  return (
    <CartProvider>
      <div className="bg-lights" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <Nav />
      <main id="conteudo">
        <Hero />
        <Marquee />
        <Services />
        <Payment />
        <Packages />
        <Guide />
        <Portfolio />
        <AppFinancas />
        <HowItWorks />
        <About />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <WhatsFloat />
      <CartFloat />
      <CartDrawer />
    </CartProvider>
  )
}
