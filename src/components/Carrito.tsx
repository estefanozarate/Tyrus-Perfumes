import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, X } from 'lucide-react'
import { TIENDA } from '../config'
import { buscarPerfume } from '../data/perfumes'
import { etiquetaTamano, precioUnitario, soles, type Linea } from '../lib/precios'
import { irA, useTienda } from '../lib/tienda'
import { useDialogo } from '../lib/useDialogo'
import { Miniatura } from './Frasco'

function textoPedido(lineas: Linea[], subtotal: number) {
  const items = lineas.map((l) => {
    const p = buscarPerfume(l.id)
    return `• ${l.cantidad} x ${p.nombre}, ${etiquetaTamano(p, l.tamano).toLowerCase()}`
  })
  return [`Hola ${TIENDA.nombre}, quiero hacer este pedido:`, ...items, `Total: ${soles(subtotal)}`].join('\n')
}

export function Carrito() {
  const { lineas, totales, cambiarCantidad, setCarritoAbierto } = useTienda()
  const [copiado, setCopiado] = useState<'no' | 'si' | 'fallo'>('no')
  const cerrar = () => setCarritoAbierto(false)
  const ref = useDialogo<HTMLElement>(cerrar)

  const pedido = textoPedido(lineas, totales.subtotal)
  const porWhatsapp = Boolean(TIENDA.whatsapp)
  const enlace = porWhatsapp
    ? `https://wa.me/${TIENDA.whatsapp}?text=${encodeURIComponent(pedido)}`
    : `https://ig.me/m/${TIENDA.instagram}`

  // Instagram no permite prellenar mensajes: se copia el pedido para pegarlo en el chat.
  const alEnviar = () => {
    if (porWhatsapp) return
    try {
      navigator.clipboard.writeText(pedido).then(() => setCopiado('si'), () => setCopiado('fallo'))
    } catch {
      setCopiado('fallo')
    }
  }

  return (
    <div className="fixed inset-0 z-50">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-noche/75" onClick={cerrar} />
      <motion.aside
        ref={ref} role="dialog" aria-modal="true" aria-labelledby="carrito-titulo" tabIndex={-1}
        initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
        className="absolute inset-y-0 right-0 flex w-full max-w-[480px] flex-col bg-humo outline-none"
      >
        <header className="flex items-center justify-between px-5 pt-5 pb-3 sm:px-8 sm:pt-7">
          <h2 id="carrito-titulo" className="text-3xl text-champan">Tu carrito</h2>
          <button type="button" onClick={cerrar} aria-label="Cerrar carrito" className="-mr-2 grid size-11 place-items-center text-champan hover:text-marfil"><X size={22} strokeWidth={1.5} /></button>
        </header>

        {!lineas.length ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-5 px-5 pb-24 sm:px-8">
            <p className="font-titulo text-3xl leading-tight">Aún no has elegido ningún perfume</p>
            <p className="text-arena">Si no sabes por dónde empezar, arma un pack de 3 decants y prueba en tu piel.</p>
            <button type="button" className="boton-oro" onClick={() => { cerrar(); setTimeout(() => irA('catalogo'), 60) }}>Ver la colección</button>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-8">
              <AnimatePresence initial={false}>
                {lineas.map((l) => {
                  const p = buscarPerfume(l.id)
                  const nombre = `${p.nombre}, ${etiquetaTamano(p, l.tamano)}`
                  return (
                    <motion.li key={l.id + l.tamano} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                      <div className="flex gap-4 border-b border-bronce/30 py-4">
                        <Miniatura perfume={p} className="h-[104px] w-[84px]" />
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex justify-between gap-3">
                            <h3 className="text-xl leading-tight">{p.nombre}</h3>
                            <span className="shrink-0 text-champan">{soles(precioUnitario(p, l.tamano) * l.cantidad)}</span>
                          </div>
                          <p className="text-[15px] text-arena">{etiquetaTamano(p, l.tamano)}</p>
                          <div className="mt-auto flex items-center justify-between">
                            <div className="flex items-center border border-bronce/60" role="group" aria-label={`Cantidad de ${nombre}`}>
                              <button type="button" className="grid size-10 place-items-center text-champan hover:bg-cuero" aria-label="Quitar uno" onClick={() => cambiarCantidad(l.id, l.tamano, l.cantidad - 1)}><Minus size={15} /></button>
                              <span className="w-7 text-center tabular-nums" aria-live="polite">{l.cantidad}</span>
                              <button type="button" className="grid size-10 place-items-center text-champan hover:bg-cuero" aria-label="Agregar uno" onClick={() => cambiarCantidad(l.id, l.tamano, l.cantidad + 1)}><Plus size={15} /></button>
                            </div>
                            <button type="button" className="enlace min-h-10 text-[15px] text-arena hover:text-marfil" aria-label={`Eliminar ${nombre}`} onClick={() => cambiarCantidad(l.id, l.tamano, 0)}>Eliminar</button>
                          </div>
                        </div>
                      </div>
                    </motion.li>
                  )
                })}
              </AnimatePresence>
            </ul>

            <footer className="px-5 pt-5 pb-6 sm:px-8 sm:pb-8">
              {totales.ahorro > 0 && (
                <p className="flex justify-between text-arena"><span>Descuento por pack de decants</span><span>− {soles(totales.ahorro)}</span></p>
              )}
              <p className="flex items-baseline justify-between" aria-live="polite">
                <span>Subtotal</span><span className="font-titulo text-[2rem] text-champan">{soles(totales.subtotal)}</span>
              </p>
              <p className="mb-4 text-[15px] text-arena">Coordinamos el envío y el pago contigo por mensaje.</p>
              <a href={enlace} target="_blank" rel="noopener noreferrer" onClick={alEnviar} className="boton-oro w-full">
                Enviar pedido por {porWhatsapp ? 'WhatsApp' : 'Instagram'}
              </a>
              <div aria-live="polite">
                {copiado === 'si' && <p className="mt-3 text-[15px]">Copiamos tu pedido. Pégalo en el chat de @{TIENDA.instagram}.</p>}
                {copiado === 'fallo' && (
                  <label className="mt-3 block text-[15px]">
                    Copia este texto y pégalo en el chat de @{TIENDA.instagram}:
                    <textarea readOnly value={pedido} rows={4} onFocus={(e) => e.target.select()} className="mt-2 w-full bg-cuero p-3" />
                  </label>
                )}
              </div>
            </footer>
          </>
        )}
      </motion.aside>
    </div>
  )
}
