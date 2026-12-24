import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Shuffle } from 'lucide-react'
import { PACKS_DECANT } from '../config'
import { PERFUMES, buscarPerfume } from '../data/perfumes'
import { soles, totalDecants } from '../lib/precios'
import { useTienda } from '../lib/tienda'
import { Miniatura } from './Frasco'

/** Armador de packs: eliges tamaño, tocas hasta 3 perfumes y el precio de pack se calcula solo. */
export function Decants() {
  const { agregar, setCarritoAbierto } = useTienda()
  const [tamano, setTamano] = useState<'5' | '10'>('5')
  const [elegidos, setElegidos] = useState<string[]>([])
  const alternar = (id: string) => setElegidos((e) => (e.includes(id) ? e.filter((x) => x !== id) : e.length < 3 ? [...e, id] : e))

  const sorprender = () => setElegidos([...PERFUMES].map((p) => ({ id: p.id, r: Math.random() })).sort((a, b) => a.r - b.r).slice(0, 3).map((x) => x.id))

  const n = elegidos.length
  const total = totalDecants(n, tamano)
  const ahorro = n * PACKS_DECANT[tamano][0] - total

  return (
    <section id="decants" className="bg-oro text-noche [--color-champan:#060403]">
      <div className="contenedor grid gap-x-16 gap-y-12 py-20 md:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col">
          <h2 className="text-[clamp(2.4rem,5vw,4.6rem)]">Pruébalo en tu piel antes del frasco</h2>
          <p className="mt-5 max-w-[42ch] text-lg">Un decant es el mismo perfume en un atomizador pequeño. Elige hasta tres fragancias: mientras más llevas, menos cuesta cada una.</p>

          <table className="mt-9 w-full max-w-[460px] text-left tabular-nums">
            <caption className="sr-only">Precio total por cantidad de decants</caption>
            <thead>
              <tr className="border-b border-noche/40">
                <th className="py-2 font-normal">Decants</th>
                {(['5', '10'] as const).map((t) => <th key={t} className="py-2 text-right font-normal">{t} ml</th>)}
              </tr>
            </thead>
            <tbody>
              {[0, 1, 2].map((i) => (
                <tr key={i} className={`border-b border-noche/20 font-titulo text-2xl transition-opacity duration-300 ${n && n !== i + 1 ? 'opacity-45' : ''}`}>
                  <th className="py-2.5 font-normal">{i + 1}</th>
                  {(['5', '10'] as const).map((t) => (
                    <td key={t} className="py-2.5 text-right">
                      <span className={n === i + 1 && t === tamano ? 'underline decoration-1 underline-offset-[6px]' : ''}>{soles(PACKS_DECANT[t][i])}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-titulo text-2xl">Arma tu pack</p>
            <div role="group" aria-label="Tamaño del decant" className="flex border border-noche">
              {(['5', '10'] as const).map((t) => (
                <button key={t} type="button" aria-pressed={tamano === t} onClick={() => setTamano(t)} className={`min-h-11 px-6 transition-colors ${tamano === t ? 'bg-noche text-oro' : 'hover:bg-noche/10'}`}>{t} ml</button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
            {[0, 1, 2].map((i) => {
              const p = elegidos[i] ? buscarPerfume(elegidos[i]) : null
              return (
                <div key={i} className="relative aspect-4/5 sm:aspect-square">
                  <span className="absolute inset-0 grid place-items-center border border-dashed border-noche/50" aria-hidden><Plus size={22} strokeWidth={1.25} /></span>
                  <AnimatePresence>
                    {p && (
                      <motion.button
                        key={p.id} type="button" onClick={() => alternar(p.id)} aria-label={`Quitar ${p.nombre} del pack`}
                        initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className="absolute inset-0 flex flex-col bg-cuero text-marfil"
                      >
                        <Miniatura perfume={p} className="min-h-0 w-full flex-1" />
                        <span className="w-full bg-noche px-2 py-2 text-center text-[14px] leading-tight sm:text-base">{p.nombre}</span>
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          <ul className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-8 sm:gap-3">
            {PERFUMES.map((p) => {
              const activo = elegidos.includes(p.id)
              return (
                <li key={p.id}>
                  <button
                    type="button" aria-pressed={activo} aria-label={p.nombre} title={p.nombre} disabled={!activo && n === 3} onClick={() => alternar(p.id)}
                    className={`block w-full transition-opacity duration-300 disabled:cursor-not-allowed disabled:opacity-45 ${activo ? 'outline-2 outline-offset-2 outline-noche' : ''}`}
                  >
                    <Miniatura perfume={p} className="aspect-4/5 w-full" />
                  </button>
                </li>
              )
            })}
            <li className="max-sm:hidden">
              <button type="button" onClick={sorprender} className="grid aspect-4/5 w-full place-content-center justify-items-center gap-1.5 border border-noche/60 text-[14px] leading-tight transition-colors hover:bg-noche hover:text-oro">
                <Shuffle size={19} strokeWidth={1.4} aria-hidden /> Al azar
              </button>
            </li>
          </ul>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
            <p aria-live="polite">
              <span className="font-titulo text-4xl">{soles(total)}</span>
              <span className="ml-3">{n === 0 ? 'Toca un perfume para empezar' : ahorro > 0 ? `Ahorras ${soles(ahorro)}` : 'Agrega otro y ahorra'}</span>
            </p>
            <button
              type="button" disabled={!n}
              onClick={() => { agregar(elegidos.map((id) => ({ id, tamano }))); setElegidos([]); setCarritoAbierto(true) }}
              className="min-h-[52px] bg-noche px-8 font-medium text-[#ecd3a2] transition-colors hover:bg-cuero disabled:cursor-not-allowed disabled:opacity-40 max-sm:w-full"
            >
              Agregar al carrito
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
