import { FAMILIAS, PERFUMES, buscarPerfume } from '../data/perfumes'
import { irA, useTienda } from '../lib/tienda'

export function Familias() {
  const { setFamilia } = useTienda()
  return (
    <section id="familias" className="py-20 md:py-28">
      <div className="contenedor">
        <h2 className="max-w-[16em] text-[clamp(2.1rem,4.4vw,3.9rem)] text-champan">Empieza por el aroma que ya te gusta</h2>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-px md:mt-14 lg:flex lg:h-[560px]">
        {FAMILIAS.map((f) => {
          const p = buscarPerfume(f.perfume)
          const cuantos = PERFUMES.filter((x) => x.familias.includes(f.id)).length
          return (
            <button
              key={f.id} type="button"
              onClick={() => { setFamilia(f.id); irA('catalogo') }}
              className="group relative isolate h-[340px] overflow-hidden bg-humo text-left transition-[flex-grow] duration-700 ease-seda sm:h-[420px] lg:h-auto lg:flex-1 lg:hover:flex-[1.7] lg:focus-visible:flex-[1.7]"
              style={{ ['--tono' as string]: p.tono }}
            >
              <span aria-hidden className="absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_30%,var(--tono),transparent)] opacity-35 transition-opacity duration-700 group-hover:opacity-80 group-focus-visible:opacity-80" />
              <img
                src={`./perfumes/${p.foto}.webp`} alt="" loading="lazy"
                className="absolute top-[6%] left-1/2 h-[76%] lg:h-[80%] w-auto max-w-none -translate-x-1/2 transition-transform duration-1000 ease-seda group-hover:scale-105"
              />
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-noche from-12% via-noche/75 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-4 sm:p-7">
                <span className="font-titulo text-[clamp(1.45rem,2.5vw,2.3rem)] leading-[1.05] text-champan">{f.nombre}</span>
                <span className="hidden max-w-[30ch] text-marfil/85 sm:block">{f.descripcion}</span>
                <span className="text-[15px] text-arena">Ver {cuantos} perfumes</span>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
