import type { Perfume } from '../data/perfumes'

const ruta = (p: Perfume) => `./perfumes/${p.foto}.webp`

/** Escenario común a todas las fotos: luz del color del perfume, frasco apoyado y reflejo sobre agua oscura. */
export function Frasco({ perfume: p, className = '', prioridad = false }: { perfume: Perfume; className?: string; prioridad?: boolean }) {
  const alt = `${p.nombre} de ${p.casa}`
  return (
    <div className={`relative isolate overflow-hidden bg-linear-to-b from-humo to-cuero ${className}`} style={{ ['--tono' as string]: p.tono }}>
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(62%_46%_at_50%_56%,var(--color-oro),transparent)] opacity-30 transition-opacity duration-700 group-hover:opacity-10" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(66%_50%_at_50%_56%,var(--tono),transparent)] opacity-30 transition-opacity duration-700 group-hover:opacity-70" />
      {!p.foto ? (
        <div className="absolute inset-0 grid place-content-center justify-items-center gap-4">
          <img src="./monograma.webp" alt={alt} loading="lazy" width={558} height={506} className="w-[clamp(64px,42%,150px)] justify-self-center opacity-80" />
          <span className="text-[15px] text-arena">Foto en camino</span>
        </div>
      ) : p.tipoFoto === 'mano' ? (
        <img src={ruta(p)} alt={alt} loading={prioridad ? 'eager' : 'lazy'} className="absolute inset-0 size-full scale-110 object-contain transition-transform duration-1000 ease-seda group-hover:scale-[1.15]" />
      ) : (
        <>
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[16%] bg-linear-to-b from-noche/70 to-noche/20" />
          <div className="absolute inset-x-0 bottom-[14%] flex h-[74%] justify-center">
            <div className="relative h-full transition-transform duration-1000 ease-seda group-hover:-translate-y-[2.5%]">
              <img src={ruta(p)} alt={alt} loading={prioridad ? 'eager' : 'lazy'} className="h-full w-auto max-w-none" />
            </div>
            <img
              src={ruta(p)} alt="" aria-hidden loading="lazy"
              className="absolute top-full h-full w-auto max-w-none -scale-y-100 opacity-30 blur-[2px] transition-transform duration-1000 ease-seda [mask-image:linear-gradient(to_top,#000,transparent_20%)] group-hover:translate-y-[2.5%]"
            />
          </div>
        </>
      )}
    </div>
  )
}

export function Miniatura({ perfume: p, className = '' }: { perfume: Perfume; className?: string }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden bg-cuero ${className}`}>
      <img
        src={p.foto ? ruta(p) : './monograma.webp'} alt="" loading="lazy"
        className={`absolute object-contain ${!p.foto ? 'inset-[20%] size-[60%] opacity-80' : p.tipoFoto === 'mano' ? 'inset-0 size-full scale-140' : 'inset-[8%] size-[84%]'}`}
      />
    </span>
  )
}
