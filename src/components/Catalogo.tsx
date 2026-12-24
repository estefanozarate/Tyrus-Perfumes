import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { FAMILIAS, GENEROS, PERFUMES, type Genero, type Perfume } from '../data/perfumes'
import { PACKS_DECANT } from '../config'
import { soles } from '../lib/precios'
import { irA, useTienda } from '../lib/tienda'
import { TarjetaPerfume } from './TarjetaPerfume'

const ORDENES = {
  destacados: { nombre: 'Destacados', comparar: () => 0 },
  menor: { nombre: 'Menor precio', comparar: (a: Perfume, b: Perfume) => a.precio - b.precio },
  mayor: { nombre: 'Mayor precio', comparar: (a: Perfume, b: Perfume) => b.precio - a.precio },
  nombre: { nombre: 'Nombre', comparar: (a: Perfume, b: Perfume) => a.nombre.localeCompare(b.nombre, 'es') },
}
type Orden = keyof typeof ORDENES

function Opciones<T extends string>({ titulo, todas, opciones, valor, alCambiar, contar }: {
  titulo: string
  todas: string
  opciones: { id: T; nombre: string }[]
  valor: T | null
  alCambiar: (v: T | null) => void
  contar: (v: T | null) => number
}) {
  return (
    <div role="group" aria-label={titulo} className="md:flex md:items-baseline">
      <span aria-hidden className="block pt-2 text-[15px] text-arena/80 md:w-[74px] md:shrink-0 md:pt-0">{titulo}</span>
      <div className="sin-barra -mx-[18px] flex gap-x-6 overflow-x-auto px-[18px] md:mx-0 md:flex-wrap md:px-0">
      {[{ id: null, nombre: todas }, ...opciones].map((o) => {
        const activa = o.id === valor
        const n = contar(o.id)
        return (
          <button
            key={o.id ?? 'todas'} type="button" aria-pressed={activa} disabled={!n && !activa}
            onClick={() => alCambiar(o.id)}
            className={`relative shrink-0 py-3 whitespace-nowrap transition-colors disabled:cursor-default disabled:opacity-35 ${activa ? 'text-champan' : 'text-arena hover:text-marfil'}`}
          >
            {o.nombre} <span className="text-[14px] opacity-70">{n}</span>
            {activa && <motion.span layoutId={`marca-${titulo}`} className="absolute inset-x-0 bottom-1.5 h-px bg-champan" />}
          </button>
        )
      })}
      </div>
    </div>
  )
}

export function Catalogo() {
  const { familia, setFamilia } = useTienda()
  const [genero, setGenero] = useState<Genero | null>(null)
  const [orden, setOrden] = useState<Orden>('destacados')

  const filtrar = (f: typeof familia, g: typeof genero) =>
    PERFUMES.filter((p) => (!f || p.familias.includes(f)) && (!g || p.genero === g))
  const visibles = useMemo(() => filtrar(familia, genero).sort(ORDENES[orden].comparar), [familia, genero, orden])
  const sinFiltros = !familia && !genero

  return (
    <section id="catalogo" className="contenedor pt-6 pb-24 md:pt-10 md:pb-32">
      <h2 className="text-[clamp(2.1rem,4.4vw,3.9rem)] text-champan">La colección</h2>

      <div className="mt-6 flex flex-col gap-x-10 border-b border-bronce/40 pb-3 md:mt-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <Opciones titulo="Familia" todas="Todas" opciones={FAMILIAS} valor={familia} alCambiar={setFamilia} contar={(f) => filtrar(f, genero).length} />
          <Opciones titulo="Género" todas="Todos" opciones={GENEROS} valor={genero} alCambiar={setGenero} contar={(g) => filtrar(familia, g).length} />
        </div>
        <label className="relative flex shrink-0 items-center gap-2 py-3 text-arena">
          Ordenar por
          <select value={orden} onChange={(e) => setOrden(e.target.value as Orden)} className="appearance-none bg-transparent pr-6 text-marfil [&>option]:bg-cuero">
            {Object.entries(ORDENES).map(([id, o]) => <option key={id} value={id}>{o.nombre}</option>)}
          </select>
          <ChevronDown size={16} aria-hidden className="pointer-events-none -ml-6" />
        </label>
      </div>
      <p className="sr-only" aria-live="polite">{visibles.length} perfumes</p>

      {visibles.length ? (
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-5 md:gap-y-14 xl:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibles.map((p) => (
              <motion.li key={p.id} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <TarjetaPerfume perfume={p} />
              </motion.li>
            ))}
            {sinFiltros && (
              <motion.li key="decants" layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="md:hidden xl:block">
                <button type="button" onClick={() => irA('decants')} className="group flex aspect-4/5 w-full flex-col justify-end bg-oro p-4 text-left text-noche transition-colors duration-500 hover:bg-champan sm:p-7">
                  <span className="font-titulo text-[clamp(1.4rem,2.3vw,2.2rem)] leading-[1.05]">¿Todavía no te decides?</span>
                  <span className="mt-3 text-[15px] leading-snug sm:text-[17px]">Prueba cualquiera en decant de 5 ml por {soles(PACKS_DECANT['5'][0])}.</span>
                </button>
              </motion.li>
            )}
          </AnimatePresence>
        </ul>
      ) : (
        <div className="py-24 text-center">
          <p className="font-titulo text-3xl">No hay perfumes con esa combinación</p>
          <button type="button" className="enlace mt-4 min-h-11 text-champan" onClick={() => { setFamilia(null); setGenero(null) }}>Quitar filtros</button>
        </div>
      )}
    </section>
  )
}
