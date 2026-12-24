import type { Perfume } from '../data/perfumes'

/* Cada franja es un corte del mismo triángulo, de la punta a la base. */
const NIVELES = [
  { clave: 'salida', nombre: 'Notas de salida', momento: 'Los primeros 15 minutos', corte: 'polygon(50% 0, 66.3% 100%, 33.7% 100%)', color: 'from-champan to-[#dfbf84]' },
  { clave: 'corazon', nombre: 'Notas de corazón', momento: 'De 2 a 4 horas', corte: 'polygon(33% 0, 67% 0, 83% 100%, 17% 100%)', color: 'from-[#d8b375] to-oro' },
  { clave: 'fondo', nombre: 'Notas de fondo', momento: 'Lo que queda en la piel', corte: 'polygon(16.3% 0, 83.7% 0, 100% 100%, 0 100%)', color: 'from-[#ba8c49] to-bronce' },
] as const

export function Piramide({ notas }: { notas: Perfume['notas'] }) {
  return (
    <ol className="grid gap-1">
      {NIVELES.map((n) => (
        <li key={n.clave} className="grid min-h-[84px] grid-cols-[92px_1fr] items-stretch gap-5 sm:grid-cols-[124px_1fr] sm:gap-7">
          <span aria-hidden className={`bg-linear-to-b ${n.color}`} style={{ clipPath: n.corte }} />
          <span className="flex flex-col justify-center py-2">
            <span className="flex flex-wrap items-baseline justify-between gap-x-4">
              <span className="text-champan">{n.nombre}</span>
              <span className="text-[14px] text-arena max-sm:w-full">{n.momento}</span>
            </span>
            <span className="leading-snug">{notas[n.clave].join(', ')}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}
