/* Gera o "Pix copia e cola" (BR Code estático, padrão do Banco Central) com valor fixo. */

const campo = (id: string, valor: string) => id + String(valor.length).padStart(2, '0') + valor

/** Tira acento e caracteres fora do padrão do BR Code. */
const limpar = (s: string, max: number) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^A-Za-z0-9 .,@+\-/]/g, '')
    .trim()
    .slice(0, max)

/** CRC16-CCITT (polinômio 0x1021, início 0xFFFF), como pede o padrão. */
function crc16(texto: string): string {
  let crc = 0xffff
  for (const byte of new TextEncoder().encode(texto)) {
    crc ^= byte << 8
    for (let i = 0; i < 8; i++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff
  }
  return crc.toString(16).toUpperCase().padStart(4, '0')
}

export function pixCopiaECola(o: { chave: string; nome: string; cidade: string; valor: number; identificador?: string }): string {
  const txid = (o.identificador || '***').replace(/[^A-Za-z0-9]/g, '').slice(0, 25) || '***'
  const conta = campo('00', 'br.gov.bcb.pix') + campo('01', o.chave.trim())
  const corpo =
    campo('00', '01') +
    campo('26', conta) +
    campo('52', '0000') +
    campo('53', '986') +
    campo('54', o.valor.toFixed(2)) +
    campo('58', 'BR') +
    campo('59', limpar(o.nome, 25) || 'EBM') +
    campo('60', limpar(o.cidade, 15) || 'BRASIL') +
    campo('62', campo('05', txid)) +
    '6304'
  return corpo + crc16(corpo)
}
