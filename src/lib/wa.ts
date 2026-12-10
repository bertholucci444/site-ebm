import { contato, mensagens } from '../data/site'

export const waLink = (texto: string = mensagens.geral) =>
  `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(texto)}`

export const brl = (v: number | null) => (v === null ? 'Sob consulta' : `R$ ${v}`)
