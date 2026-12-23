import { useEffect } from 'react'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Areas } from './components/Areas'
import { Provador } from './components/Provador'
import { Niches } from './components/Niches'
import { Portfolio } from './components/Portfolio'
import { Services } from './components/Services'
import { Packages } from './components/Packages'
import { HowItWorks } from './components/HowItWorks'
import { Connect } from './components/Connect'
import { AppFinancas } from './components/AppFinancas'
import { About } from './components/About'
import { Faq } from './components/Faq'
import { FinalCta } from './components/FinalCta'
import { Footer } from './components/Footer'
import { WhatsFloat } from './components/WhatsFloat'
import { CartDrawer, CartFloat } from './components/CartDrawer'
import { CartProvider } from './lib/cart'
import { iniciarRevelacao } from './lib/motion'

/* Ordem pensada pra vender: promessa → prova → o que faz → pacotes → como funciona → dúvidas → chamada */
export default function App() {
  useEffect(() => iniciarRevelacao(), [])
  return (
    <CartProvider>
      <Nav />
      <main id="conteudo">
        <Hero />
        <Marquee />
        <Areas />
        <Provador />
        <Niches />
        <Portfolio />
        <Services />
        <Packages />
        <HowItWorks />
        <Connect />
        <AppFinancas />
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
