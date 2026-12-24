import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { buscarPerfume, nombreFamilia, nombreGenero } from '../data/perfumes'
import { precioUnitario, soles, type Tamano } from '../lib/precios'
import { useTienda } from '../lib/tienda'
import { useDialogo } from '../lib/useDialogo'
import { Frasco } from './Frasco'
import { Piramide } from './Piramide'

export function DetallePerfume({ id }: { id: string }) {
  const { setDetalle, agregar, setCarritoAbierto } = useTienda()
  const p = buscarPerfume(id)
  const [tamano, setTamano] = useState<Tamano>('frasco')
  const cerrar = () => setDetalle(null)
  const ref = useDialogo<HTMLDivElement>(cerrar)
  const precio = precioUnitario(p, tamano)

  const tamanos: { id: Tamano; nombre: string; ml: string }[] = [
    { id: '5', nombre: 'Decant', ml: '5 ml' },
    { id: '10', nombre: 'Decant', ml: '10 ml' },
    { id: 'frasco', nombre: 'Frasco', ml: `${p.ml} ml` },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 grid place-items-end md:place-items-center md:p-6">
      <div className="absolute inset-0 bg-noche/85 backdrop-blur-sm" onClick={cerrar} />
      <motion.div
        ref={ref} role="dialog" aria-modal="true" aria-labelledby="detalle-titulo" tabIndex={-1}
        initial={{ y: 48 }} animate={{ y: 0 }} exit={{ y: 48 }}
        className="relative grid max-h-[94svh] w-full overflow-y-auto overscroll-contain bg-humo outline-none md:max-h-[min(820px,92svh)] md:max-w-[1120px] md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:overflow-hidden"
      >
        <Frasco perfume={p} prioridad className="h-[44svh] md:h-auto md:min-h-[600px]" />

        <div className="flex min-h-0 flex-col md:overflow-y-auto">
          <div className="flex flex-col gap-6 p-5 pt-7 sm:p-9">
            <header>
              <h2 id="detalle-titulo" className="pr-12 text-[clamp(2.1rem,3.6vw,3.1rem)] text-champan">{p.nombre}</h2>
              <p className="mt-2 text-arena">{p.concentracion} de {p.casa}, {nombreGenero(p.genero).toLowerCase()}<br />Familia: {p.familias.map((f) => nombreFamilia(f).toLowerCase()).join(', ')}</p>
              <p className="mt-4 max-w-[52ch] text-lg leading-normal">{p.descripcion}</p>
            </header>

            <Piramide notas={p.notas} />

            <fieldset>
              <legend className="mb-3 text-arena">Tamaño</legend>
              <div className="grid grid-cols-3 gap-2">
                {tamanos.map((t) => (
                  <label key={t.id} className={`relative cursor-pointer border p-3 transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-champan sm:px-4 ${tamano === t.id ? 'border-champan bg-cuero' : 'border-bronce/50 hover:border-oro'}`}>
                    <input type="radio" name="tamano" value={t.id} checked={tamano === t.id} onChange={() => setTamano(t.id)} className="sr-only" />
                    <span className="block text-[15px] text-arena">{t.nombre}</span>
                    <span className="block font-titulo text-xl leading-tight">{t.ml}</span>
                    <span className="block text-champan">{soles(precioUnitario(p, t.id))}</span>
                  </label>
                ))}
              </div>
              {tamano !== 'frasco' && <p className="mt-3 text-[15px] text-arena">Lleva 3 decants del mismo tamaño, iguales o distintos, y se aplica el precio de pack.</p>}
            </fieldset>
          </div>

          <div className="sticky bottom-0 mt-auto flex items-center gap-5 bg-humo p-5 sm:px-9 sm:pb-8">
            <span className="relative min-w-[5.2ch] overflow-hidden font-titulo text-3xl text-champan" aria-live="polite">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={precio} initial={{ y: '70%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-70%', opacity: 0 }} transition={{ duration: 0.3 }} className="block whitespace-nowrap">
                  {soles(precio)}
                </motion.span>
              </AnimatePresence>
            </span>
            <button type="button" className="boton-oro flex-1 px-4" onClick={() => { agregar([{ id: p.id, tamano }]); cerrar(); setCarritoAbierto(true) }}>
              Agregar al carrito
            </button>
          </div>
        </div>

        <button type="button" onClick={cerrar} aria-label="Cerrar" className="fixed top-[calc(6svh+10px)] right-3 grid size-11 place-items-center rounded-full bg-noche/70 text-champan transition-colors hover:text-marfil md:absolute md:top-4 md:right-4">
          <X size={22} strokeWidth={1.5} />
        </button>
      </motion.div>
    </motion.div>
  )
}
