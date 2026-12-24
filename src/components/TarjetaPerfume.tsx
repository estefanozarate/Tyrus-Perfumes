import { useEffect, useState } from 'react'
import { Check, ShoppingBag } from 'lucide-react'
import type { Perfume } from '../data/perfumes'
import { soles } from '../lib/precios'
import { useTienda } from '../lib/tienda'
import { Frasco } from './Frasco'

export function TarjetaPerfume({ perfume: p }: { perfume: Perfume }) {
  const { agregar, avisar, setDetalle } = useTienda()
  const [listo, setListo] = useState(false)

  useEffect(() => {
    if (!listo) return
    const t = setTimeout(() => setListo(false), 1600)
    return () => clearTimeout(t)
  }, [listo])

  return (
    <article className="flex h-full flex-col">
      <button type="button" onClick={() => setDetalle(p.id)} className="group flex w-full flex-1 flex-col items-stretch text-left">
        <Frasco perfume={p} className="aspect-4/5" />
        <span className="mt-4 flex items-baseline justify-between gap-3 max-sm:flex-col max-sm:gap-0.5">
          <span role="heading" aria-level={3} className="font-titulo text-[clamp(1.2rem,1.75vw,1.6rem)] leading-tight transition-colors group-hover:text-champan">{p.nombre}</span>
          <span className="shrink-0 text-lg text-champan max-sm:order-3">{soles(p.precio)}</span>
          <span className="text-[15px] leading-snug text-arena sm:hidden">{p.casa}, {p.concentracion}</span>
        </span>
        <span className="hidden text-[15px] text-arena sm:block">{p.casa}, {p.concentracion}</span>
      </button>
      <button
        type="button"
        onClick={() => { agregar([{ id: p.id, tamano: 'frasco' }]); avisar(`${p.nombre}, frasco de ${p.ml} ml`); setListo(true) }}
        aria-label={`Agregar ${p.nombre} al carrito`}
        className="mt-3 flex min-h-11 w-full items-center justify-center gap-2.5 border border-bronce/70 px-2 text-[15px] text-champan transition-colors duration-300 hover:border-champan hover:bg-champan hover:text-noche sm:text-base"
      >
        {listo ? <Check size={17} strokeWidth={1.75} aria-hidden /> : <ShoppingBag size={17} strokeWidth={1.5} aria-hidden />}
        {listo ? 'Agregado' : <span>Agregar<span className="max-sm:hidden"> al carrito</span></span>}
      </button>
    </article>
  )
}
