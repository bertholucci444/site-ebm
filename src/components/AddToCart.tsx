import { useCart, type CartItem } from '../lib/cart'
import { Icon } from './Icon'

type Props = Omit<CartItem, 'qtd'> & { variant?: 'icone' | 'grande' | 'branco' }

/** Botão de adicionar ao pedido. Depois de adicionado vira um seletor − 1 +. */
export function AddToCart({ variant = 'icone', ...item }: Props) {
  const { add, setQtd, qtdOf } = useCart()
  const qtd = qtdOf(item.id)
  const grande = variant !== 'icone'
  const branco = variant === 'branco'

  if (qtd === 0) {
    return grande ? (
      <button type="button" onClick={() => add(item)} className={`btn w-full ${branco ? 'bg-white text-roxo-sombra hover:bg-off' : 'btn-primary'}`}>
        <Icon name="cart" className="size-5" /> Adicionar ao pedido
        <span className="sr-only">: {item.nome}</span>
      </button>
    ) : (
      <button
        type="button"
        onClick={() => add(item)}
        aria-label={`Adicionar ${item.nome} ao pedido`}
        className="grid size-11 shrink-0 place-items-center rounded-full border border-roxo/70 text-white transition-colors hover:bg-roxo-botao"
      >
        <Icon name="plus" className="size-5" />
      </button>
    )
  }

  const botao = `grid size-10 place-items-center rounded-full text-white transition-colors ${branco ? 'bg-roxo-sombra/40 hover:bg-roxo-sombra/70' : 'bg-ink/60 hover:bg-roxo-botao'}`
  return (
    <div
      role="group"
      aria-label={`${item.nome} no pedido`}
      className={`inline-flex shrink-0 items-center justify-between rounded-full border p-0.5 ${grande ? 'min-h-[52px] w-full px-1.5' : ''} ${branco ? 'border-white/60 bg-white/10' : 'border-roxo bg-roxo/15'}`}
    >
      <button type="button" className={botao} onClick={() => setQtd(item.id, qtd - 1)} aria-label={qtd === 1 ? `Tirar ${item.nome} do pedido` : `Diminuir quantidade de ${item.nome}`}>
        <Icon name={qtd === 1 ? 'trash' : 'minus'} className="size-4" />
      </button>
      <span className="min-w-6 px-1 text-center text-sm font-extrabold text-white" aria-live="polite">
        {qtd}
        {grande && ' no pedido'}
      </span>
      <button type="button" className={botao} onClick={() => setQtd(item.id, qtd + 1)} aria-label={`Aumentar quantidade de ${item.nome}`}>
        <Icon name="plus" className="size-4" />
      </button>
    </div>
  )
}
