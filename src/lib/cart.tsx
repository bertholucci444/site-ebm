import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { carrinho, mostrarPrecos } from '../data/site'
import { brl, waLink } from './wa'

export type CartItem = { id: string; nome: string; tipo: 'Serviço' | 'Pacote'; price: number | null; qtd: number }
type NewItem = Omit<CartItem, 'qtd'>

type Cart = {
  items: CartItem[]
  count: number
  open: boolean
  setOpen: (v: boolean) => void
  add: (item: NewItem) => void
  setQtd: (id: string, qtd: number) => void
  remove: (id: string) => void
  clear: () => void
  qtdOf: (id: string) => number
  /** último item adicionado (para o aviso "adicionado ao carrinho") */
  lastAdded: { nome: string; at: number } | null
}

const Ctx = createContext<Cart | null>(null)
const KEY = 'ebm-carrinho-v1'

function load(): CartItem[] {
  try {
    const raw = localStorage.getItem(KEY)
    const v = raw ? JSON.parse(raw) : []
    if (!Array.isArray(v)) return []
    // não confia no que está salvo: confere tipo e tamanho de cada campo
    return v
      .filter((i) => i && typeof i.id === 'string' && typeof i.nome === 'string' && Number.isFinite(i.qtd) && i.qtd > 0)
      .slice(0, 60)
      .map((i) => ({
        id: i.id.slice(0, 200),
        nome: i.nome.slice(0, 200),
        tipo: i.tipo === 'Pacote' ? 'Pacote' : 'Serviço',
        price: Number.isFinite(i.price) ? i.price : null,
        qtd: Math.min(99, Math.floor(i.qtd) || 1),
      }))
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const carregado = useRef(false)
  const [open, setOpen] = useState(false)
  const [lastAdded, setLastAdded] = useState<Cart['lastAdded']>(null)

  // lê o carrinho salvo (e de novo quando a pessoa volta do guia pelo botão "voltar")
  useEffect(() => {
    setItems(load())
    const voltou = (e: PageTransitionEvent) => e.persisted && setItems(load())
    window.addEventListener('pageshow', voltou)
    return () => window.removeEventListener('pageshow', voltou)
  }, [])

  // guarda o carrinho neste navegador (se a pessoa voltar depois, ele continua lá)
  useEffect(() => {
    if (!carregado.current) {
      carregado.current = true // primeira volta: ainda não leu o que estava salvo
      return
    }
    try {
      localStorage.setItem(KEY, JSON.stringify(items))
    } catch {
      /* navegador bloqueou: o carrinho só vale enquanto a página estiver aberta */
    }
  }, [items])

  const add = useCallback((item: NewItem) => {
    setItems((list) => {
      const found = list.find((i) => i.id === item.id)
      if (found) return list.map((i) => (i.id === item.id ? { ...i, qtd: Math.min(99, i.qtd + 1) } : i))
      return [...list, { ...item, qtd: 1 }]
    })
    setLastAdded({ nome: item.nome, at: Date.now() })
  }, [])
  const setQtd = useCallback((id: string, qtd: number) => {
    setItems((list) => (qtd <= 0 ? list.filter((i) => i.id !== id) : list.map((i) => (i.id === id ? { ...i, qtd: Math.min(99, qtd) } : i))))
  }, [])
  const remove = useCallback((id: string) => setItems((list) => list.filter((i) => i.id !== id)), [])
  const clear = useCallback(() => setItems([]), [])

  const value = useMemo<Cart>(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.qtd, 0),
      open,
      setOpen,
      add,
      setQtd,
      remove,
      clear,
      qtdOf: (id) => items.find((i) => i.id === id)?.qtd ?? 0,
      lastAdded,
    }),
    [items, open, add, setQtd, remove, clear, lastAdded],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useCart() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useCart fora do CartProvider')
  return c
}

/** Total dos itens com preço (só usado quando mostrarPrecos = true). */
export function cartTotal(items: CartItem[]) {
  return items.reduce((t, i) => t + (i.price ?? 0) * i.qtd, 0)
}

/** Monta a mensagem pronta do WhatsApp com tudo o que está no carrinho. */
export function cartMessage(items: CartItem[], nome: string, obs: string) {
  const linhas = [carrinho.aberturaMensagem, '']
  const grupo = (tipo: CartItem['tipo'], titulo: string) => {
    const lista = items.filter((i) => i.tipo === tipo)
    if (!lista.length) return
    linhas.push(`*${titulo}*`)
    lista.forEach((i) => linhas.push(`• ${i.qtd}x ${i.nome}${mostrarPrecos ? ` (${brl(i.price)}${i.price !== null && i.qtd > 1 ? ' cada' : ''})` : ''}`))
    linhas.push('')
  }
  grupo('Pacote', 'Pacotes')
  grupo('Serviço', 'Serviços')
  if (mostrarPrecos) {
    const temConsulta = items.some((i) => i.price === null)
    linhas.push(`Total estimado: R$ ${cartTotal(items)}${temConsulta ? ' + itens sob consulta' : ''}`, '')
  }
  if (nome.trim()) linhas.push(`Nome: ${nome.trim()}`)
  if (obs.trim()) linhas.push(`Sobre a loja / ideia: ${obs.trim()}`)
  if (nome.trim() || obs.trim()) linhas.push('')
  linhas.push(carrinho.fechamentoMensagem)
  return linhas.join('\n')
}

export const cartLink = (items: CartItem[], nome: string, obs: string) => waLink(cartMessage(items, nome, obs))
