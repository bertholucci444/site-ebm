/* "Como ficaria a sua loja": perfis de EXEMPLO (as marcas não existem).
   As imagens ficam em public/img/nichos e são geradas por scripts/nichos/gerar.cjs */
import type { IconName } from '../components/Icon'

export type Nicho = {
  id: string
  /** nome no botão */
  nome: string
  /** completa a frase "Quero um perfil assim pra minha ..." */
  seu: string
  marca: string
  usuario: string
  bio: string[]
  destaques: [string, IconName][]
  /** a cor de destaque do perfil */
  cor: string
}

export const nichosSecao = {
  rotulo: 'VEJA NO SEU NEGÓCIO',
  titulo: 'COMO FICARIA A **SUA LOJA**',
  sub: 'Escolha o seu ramo e veja o Instagram pronto: foto de perfil, bio, destaques e as artes do feed.',
  aviso: 'Marcas de exemplo, criadas pela EBM. O da sua loja é feito do zero: seu nome, suas cores e as fotos do que você vende.',
}

export const nichos: Nicho[] = [
  { id: 'hamburgueria', nome: 'Hamburgueria', seu: 'pra minha hamburgueria', marca: 'Brasa 42', usuario: 'brasa42.burger', bio: ['Smash na brasa, sem frescura 🔥', 'Entrega e retirada · 18h às 23h', '👇 Peça pelo WhatsApp'], destaques: [['Cardápio', 'menu'], ['Promos', 'tag'], ['Onde fica', 'pin'], ['Pedidos', 'bag']], cor: '#ff5a1f' },
  { id: 'pizzaria', nome: 'Pizzaria', seu: 'pra minha pizzaria', marca: 'Forno da Vila', usuario: 'fornodavila.pizza', bio: ['Massa de 48 horas 🍕', 'Terça a domingo, a partir das 18h', '👇 Monte a sua meia a meia'], destaques: [['Sabores', 'menu'], ['Combos', 'tag'], ['Bairros', 'pin'], ['Pedidos', 'bag']], cor: '#ff3b2f' },
  { id: 'salao', nome: 'Salão de beleza', seu: 'pro meu salão', marca: 'Studio Lis', usuario: 'studiolis.beleza', bio: ['Cabelo, unhas e noivas', 'Com hora marcada ✨', '👇 Agende o seu horário'], destaques: [['Serviços', 'heart'], ['Antes/depois', 'camera'], ['Noivas', 'gift'], ['Agenda', 'chat']], cor: '#ff4f93' },
  { id: 'roupas', nome: 'Loja de roupas', seu: 'pra minha loja de roupas', marca: 'Ateliê Norte', usuario: 'atelienorte', bio: ['Moda do P ao GG', 'Prove na loja ou receba em casa', '👇 Veja o que chegou'], destaques: [['Novidades', 'tag'], ['Looks', 'camera'], ['Medidas', 'doc'], ['Trocas', 'bag']], cor: '#e4ff4a' },
  { id: 'confeitaria', nome: 'Confeitaria', seu: 'pra minha confeitaria', marca: 'Doce Nina', usuario: 'docenina.bolos', bio: ['Bolos e doces por encomenda 🍰', 'Peça com 5 dias de antecedência', '👇 Faça seu orçamento'], destaques: [['Sabores', 'menu'], ['Festas', 'gift'], ['Kits', 'cube'], ['Encomendas', 'chat']], cor: '#ffab2e' },
  { id: 'petshop', nome: 'Pet shop', seu: 'pro meu pet shop', marca: 'Patinha Feliz', usuario: 'patinhafeliz.pet', bio: ['Banho, tosa e ração 🐾', 'Buscamos o seu pet em casa', '👇 Agende o banho'], destaques: [['Banho', 'heart'], ['Clientes', 'camera'], ['Produtos', 'bag'], ['Dicas', 'doc']], cor: '#35b7ff' },
  { id: 'eletricista', nome: 'Eletricista', seu: 'pro meu serviço de eletricista', marca: 'Volt Elétrica', usuario: 'volt.eletrica', bio: ['Instalação e reparo elétrico ⚡', 'Casas e comércios', '👇 Chama no WhatsApp'], destaques: [['Serviços', 'briefcase'], ['Obras', 'camera'], ['Dicas', 'doc'], ['Região', 'pin']], cor: '#ffd21a' },
  { id: 'jardinagem', nome: 'Jardinagem', seu: 'pro meu serviço de jardinagem', marca: 'Verde Vivo', usuario: 'verdevivo.jardins', bio: ['Jardins bonitos o ano todo 🌿', 'Poda, grama e paisagismo', '👇 Peça uma visita'], destaques: [['Serviços', 'briefcase'], ['Antes/depois', 'camera'], ['Dicas', 'doc'], ['Região', 'pin']], cor: '#6fe04a' },
]
