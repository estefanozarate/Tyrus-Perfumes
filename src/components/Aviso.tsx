import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useTienda } from '../lib/tienda'

export function Aviso() {
  const { aviso, cerrarAviso, setCarritoAbierto } = useTienda()

  useEffect(() => {
    if (!aviso) return
    const t = setTimeout(cerrarAviso, 4000)
    return () => clearTimeout(t)
  }, [aviso?.clave]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-0 z-45 flex justify-center p-4">
      <AnimatePresence>
        {aviso && (
          <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} className="pointer-events-auto flex w-full max-w-md items-center justify-between gap-5 bg-champan py-2 pr-3 pl-5 text-noche">
            <span className="leading-snug">Agregado: {aviso.texto}</span>
            <button type="button" className="enlace min-h-11 shrink-0 px-2 font-medium" onClick={() => { cerrarAviso(); setCarritoAbierto(true) }}>Ver carrito</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
