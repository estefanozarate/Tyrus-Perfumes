import { irA, useTienda } from '../lib/tienda'
import { PACKS_DECANT } from '../config'
import { buscarPerfume } from '../data/perfumes'
import { soles } from '../lib/precios'
import { EscenaHumo } from './EscenaHumo'

export function Hero() {
  const { setDetalle } = useTienda()
  const destacado = buscarPerfume('club-de-nuit-untold')

  return (
    <section className="relative isolate flex min-h-[max(660px,100svh)] flex-col justify-end overflow-hidden md:max-h-[1100px] md:justify-center">
      <EscenaHumo />
      <div aria-hidden className="absolute inset-x-0 bottom-[18%] h-[38%] bg-linear-to-t from-noche from-38% to-transparent md:bottom-0 md:h-40 md:from-0%" />

      <div aria-hidden className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-noche/85 to-transparent" />

      {/* El frasco de la escena también es un producto */}
      <button
        type="button"
        onClick={() => setDetalle(destacado.id)}
        className="absolute top-[26%] left-1/2 h-[28%] w-[46%] -translate-x-1/2 md:top-auto md:right-[14%] md:bottom-[18%] md:left-auto md:h-[42%] md:w-[15%] md:translate-x-0"
        aria-label={`Ver ${destacado.nombre}, ${soles(destacado.precio)}`}
      />

      <div className="contenedor pointer-events-none relative pb-10 md:pt-16 md:pb-0">
        <h1 className="max-w-[9em] text-[clamp(2.9rem,7.4vw,7.6rem)] leading-[0.98] text-champan">Una mejor versión de ti</h1>
        <p className="mt-4 max-w-[34ch] text-[1.05rem] text-marfil/85 md:mt-7 md:text-xl">
          Perfumes originales y decants desde {soles(PACKS_DECANT['5'][0])}, con envío a todo Lima.
        </p>
        <div className="pointer-events-auto mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 md:mt-10">
          <button type="button" className="boton-oro" onClick={() => irA('catalogo')}>Ver la colección</button>
          <button type="button" className="enlace min-h-11 text-champan" onClick={() => irA('decants')}>Armar un pack de decants</button>
        </div>
      </div>
    </section>
  )
}
