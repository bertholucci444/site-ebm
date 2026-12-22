import { useEffect } from 'react'
import { CartDrawer, CartFloat } from '../components/CartDrawer'
import { Guide } from '../components/Guide'
import { CartProvider } from '../lib/cart'
import { iniciarRevelacao } from '../lib/motion'
import { Casca, montar } from './Casca'

/** Guia "Monte sua arte": usa o mesmo carrinho da página principal. */
function PaginaGuia() {
  useEffect(() => iniciarRevelacao(), [])
  return (
    <CartProvider>
      <Casca largura="max-w-none !p-0">
        <Guide />
      </Casca>
      <CartFloat />
      <CartDrawer />
    </CartProvider>
  )
}

montar(<PaginaGuia />)
