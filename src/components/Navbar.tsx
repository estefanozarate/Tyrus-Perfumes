import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { TIENDA } from '../config'
import { irA, useTienda } from '../lib/tienda'
import { Buscador } from './Buscador'

export const SECCIONES = [
  { id: 'catalogo', nombre: 'Catálogo' },
  { id: 'familias', nombre: 'Familias olfativas' },
  { id: 'decants', nombre: 'Decants' },
  { id: 'nosotros', nombre: 'Nosotros' },
]

const BOTON = 'relative grid size-11 place-items-center text-champan transition-colors hover:text-marfil'

export function Navbar() {
  const { totales, setCarritoAbierto } = useTienda()
  const [bajo, setBajo] = useState(false)
  const [panel, setPanel] = useState<'menu' | 'buscar' | null>(null)
  const cerrar = () => setPanel(null)

  useEffect(() => {
    const alBajar = () => setBajo(window.scrollY > 40)
    alBajar()
    addEventListener('scroll', alBajar, { passive: true })
    return () => removeEventListener('scroll', alBajar)
  }, [])

  useEffect(() => {
    if (!panel) return
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && setPanel(null)
    addEventListener('keydown', tecla)
    return () => removeEventListener('keydown', tecla)
  }, [panel])

  const ir = (id: string) => {
    cerrar()
    irA(id)
  }

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${bajo || panel ? 'bg-noche/95 backdrop-blur-md' : ''}`}>
      <div className="contenedor flex h-[72px] items-center gap-3">
        <a href="#" onClick={(e) => { e.preventDefault(); cerrar(); scrollTo({ top: 0, behavior: 'smooth' }) }} className="flex items-center gap-3" aria-label={`${TIENDA.nombre}, inicio`}>
          <img src="./monograma.webp" alt="" width={558} height={506} className="h-10 w-auto" />
          <img src="./tyrus-essence.webp" alt="" width={754} height={200} className="hidden h-7 w-auto min-[380px]:block" />
        </a>

        <nav aria-label="Principal" className="ml-auto hidden items-center gap-9 lg:flex">
          {SECCIONES.map((s) => (
            <a key={s.id} href={`#${s.id}`} onClick={(e) => { e.preventDefault(); ir(s.id) }} className="py-2 text-marfil/85 transition-colors hover:text-champan">
              {s.nombre}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center lg:ml-7">
          <button type="button" className={BOTON} aria-expanded={panel === 'buscar'} aria-label={panel === 'buscar' ? 'Cerrar buscador' : 'Buscar'} onClick={() => setPanel(panel === 'buscar' ? null : 'buscar')}>
            {panel === 'buscar' ? <X size={21} strokeWidth={1.5} /> : <Search size={21} strokeWidth={1.5} />}
          </button>
          <button type="button" className={BOTON} aria-label={`Abrir carrito, ${totales.articulos} artículos`} onClick={() => { cerrar(); setCarritoAbierto(true) }}>
            <ShoppingBag size={21} strokeWidth={1.5} />
            <AnimatePresence>
              {totales.articulos > 0 && (
                <motion.span
                  key={totales.articulos}
                  initial={{ scale: 1.6 }} animate={{ scale: 1 }} exit={{ scale: 0, position: 'absolute' }}
                  className="absolute top-1 right-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-champan px-1 text-[12px] leading-none font-medium text-noche"
                >
                  {totales.articulos}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button type="button" className={`${BOTON} lg:hidden`} aria-expanded={panel === 'menu'} aria-label={panel === 'menu' ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setPanel(panel === 'menu' ? null : 'menu')}>
            {panel === 'menu' ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false} mode="wait">
        {panel && (
          <motion.div
            key={panel}
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            {panel === 'buscar' ? (
              <Buscador alElegir={cerrar} />
            ) : (
              <nav aria-label="Menú móvil" className="contenedor flex flex-col pt-3 pb-8">
                {SECCIONES.map((s) => (
                  <a key={s.id} href={`#${s.id}`} onClick={(e) => { e.preventDefault(); ir(s.id) }} className="py-2.5 font-titulo text-[2rem] leading-tight text-champan">
                    {s.nombre}
                  </a>
                ))}
              </nav>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      {panel && <button type="button" tabIndex={-1} aria-hidden className="fixed inset-0 top-[72px] -z-10 cursor-default bg-noche/70" onClick={cerrar} />}
    </header>
  )
}
