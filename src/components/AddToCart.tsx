import { useCart, type CartItem } from '../lib/cart'
import { Icon } from './Icon'

type Props = Omit<CartItem, 'qtd'> & { variant?: 'card' | 'big' | 'bigWhite' }

/** Botão "Adicionar ao carrinho". Depois de adicionado vira um seletor − 1 +. */
export function AddToCart({ variant = 'card', ...item }: Props) {
  const { add, setQtd, qtdOf } = useCart()
  const qtd = qtdOf(item.id)
  const big = variant !== 'card'
  const white = variant === 'bigWhite'

  if (qtd === 0) {
    return (
      <button
        type="button"
        onClick={() => add(item)}
        className={
          big
            ? `btn w-full ${white ? 'bg-white text-[#3d0d75] hover:bg-off' : 'btn-primary'}`
            : 'inline-flex min-h-11 items-center gap-2 rounded-full bg-roxo-botao px-4 py-2.5 text-sm font-bold text-white transition-shadow hover:shadow-[0_0_24px_rgba(166,60,255,.55)]'
        }
      >
        <Icon name="cart" className={big ? 'size-5' : 'size-4'} />
        Adicionar ao carrinho
        <span className="sr-only">: {item.nome}</span>
      </button>
    )
  }

  const btn = `grid ${big ? 'size-12' : 'size-10'} place-items-center rounded-full transition-colors ${white ? 'bg-[#3d0d75]/40 hover:bg-[#3d0d75]/70' : 'bg-ink/60 hover:bg-roxo-botao'} text-white`
  return (
    <div
      role="group"
      aria-label={`${item.nome} no carrinho`}
      className={`inline-flex items-center justify-between gap-1 rounded-full border p-1 ${big ? 'w-full' : ''} ${white ? 'border-white/60 bg-white/10' : 'border-roxo bg-roxo/10'}`}
    >
      <button type="button" className={btn} onClick={() => setQtd(item.id, qtd - 1)} aria-label={qtd === 1 ? `Tirar ${item.nome} do carrinho` : `Diminuir quantidade de ${item.nome}`}>
        <Icon name={qtd === 1 ? 'trash' : 'minus'} className="size-4" />
      </button>
      <span className={`min-w-24 px-2 text-center text-sm font-extrabold text-white`} aria-live="polite">
        {qtd} no carrinho
      </span>
      <button type="button" className={btn} onClick={() => setQtd(item.id, qtd + 1)} aria-label={`Aumentar quantidade de ${item.nome}`}>
        <Icon name="plus" className="size-4" />
      </button>
    </div>
  )
}
