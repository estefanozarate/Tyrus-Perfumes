import { PACKS_DECANT } from '../config'
import { buscarPerfume, type Perfume } from '../data/perfumes'

export type Tamano = '5' | '10' | 'frasco'
export interface Linea { id: string; tamano: Tamano; cantidad: number }

export const soles = (n: number) => `S/ ${Number.isInteger(n) ? n : n.toFixed(2)}`

export const precioUnitario = (p: Perfume, t: Tamano) => (t === 'frasco' ? p.precio : PACKS_DECANT[t][0])

export const etiquetaTamano = (p: Perfume, t: Tamano) => (t === 'frasco' ? `Frasco ${p.ml} ml` : `Decant ${t} ml`)

/** Aplica el precio de pack cada 3 decants del mismo tamaño, aunque sean de perfumes distintos. */
export function totalDecants(cantidad: number, t: '5' | '10') {
  const [uno, dos, tres] = PACKS_DECANT[t]
  return Math.floor(cantidad / 3) * tres + [0, uno, dos][cantidad % 3]
}

export function resumen(lineas: Linea[]) {
  const sinPack = lineas.reduce((s, l) => s + precioUnitario(buscarPerfume(l.id), l.tamano) * l.cantidad, 0)
  const cuenta = (t: Tamano) => lineas.filter((l) => l.tamano === t).reduce((s, l) => s + l.cantidad, 0)
  const frascos = lineas.filter((l) => l.tamano === 'frasco').reduce((s, l) => s + buscarPerfume(l.id).precio * l.cantidad, 0)
  const subtotal = frascos + totalDecants(cuenta('5'), '5') + totalDecants(cuenta('10'), '10')
  return { subtotal, ahorro: sinPack - subtotal, articulos: lineas.reduce((s, l) => s + l.cantidad, 0) }
}
