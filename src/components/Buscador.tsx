import { useEffect, useMemo, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { PERFUMES, nombreFamilia, nombreGenero, type Perfume } from '../data/perfumes'
import { soles } from '../lib/precios'
import { useTienda } from '../lib/tienda'
import { Miniatura } from './Frasco'

const limpiar = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
const notasDe = (p: Perfume) => [...p.notas.salida, ...p.notas.corazon, ...p.notas.fondo]
const SUGERENCIAS = ['Vainilla', 'Hawas', 'Bergamota', 'Odyssey', 'Cedro']

export function Buscador({ alElegir }: { alElegir: () => void }) {
  const { setDetalle } = useTienda()
  const [texto, setTexto] = useState('')
  const campo = useRef<HTMLInputElement>(null)
  useEffect(() => campo.current?.focus(), [])

  const resultados = useMemo(() => {
    const palabras = limpiar(texto).split(/\s+/).filter(Boolean)
    if (!palabras.length) return []
    return PERFUMES.flatMap((p) => {
      const ficha = limpiar([p.nombre, p.casa, nombreGenero(p.genero), ...p.familias.map(nombreFamilia), ...notasDe(p)].join(' '))
      if (!palabras.every((x) => ficha.includes(x))) return []
      return [{ p, nota: notasDe(p).find((n) => palabras.some((x) => limpiar(n).includes(x))) }]
    })
  }, [texto])

  return (
    <div className="contenedor pt-2 pb-8">
      <label className="flex items-center gap-4 border-b border-oro/50 focus-within:border-champan">
        <Search size={22} strokeWidth={1.5} className="shrink-0 text-oro" aria-hidden />
        <span className="sr-only">Buscar perfumes</span>
        <input
          ref={campo} type="search" value={texto} onChange={(e) => setTexto(e.target.value)}
          placeholder="Nombre, marca o nota"
          className="h-16 w-full min-w-0 bg-transparent font-titulo text-2xl text-marfil outline-none placeholder:text-arena/70 md:text-3xl [&::-webkit-search-cancel-button]:hidden"
        />
      </label>

      <div aria-live="polite">
        {!texto.trim() ? (
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-arena">
            {SUGERENCIAS.map((s) => (
              <button key={s} type="button" className="enlace min-h-11" onClick={() => { setTexto(s); campo.current?.focus() }}>{s}</button>
            ))}
          </div>
        ) : resultados.length ? (
          <ul className="mt-4 grid max-h-[56vh] gap-x-8 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3">
            {resultados.map(({ p, nota }) => (
              <li key={p.id}>
                <button type="button" onClick={() => { alElegir(); setDetalle(p.id) }} className="group flex w-full items-center gap-4 py-2 text-left">
                  <Miniatura perfume={p} className="h-20 w-16" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-titulo text-xl leading-tight transition-colors group-hover:text-champan">{p.nombre}</span>
                    <span className="block text-[15px] text-arena">{nota ? `Con ${nota.toLowerCase()}` : p.casa}</span>
                  </span>
                  <span className="text-champan">{soles(p.precio)}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 text-arena">Ningún perfume coincide con “{texto.trim()}”. Prueba con una nota, por ejemplo vainilla o limón.</p>
        )}
      </div>
    </div>
  )
}
