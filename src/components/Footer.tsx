import { TIENDA } from '../config'
import { irA } from '../lib/tienda'
import { Boletin } from './Boletin'
import { SECCIONES } from './Navbar'

const REDES = [
  {
    nombre: 'Instagram', usuario: `@${TIENDA.instagram}`, url: `https://www.instagram.com/${TIENDA.instagram}`,
    icono: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r=".6" fill="currentColor" /></>,
  },
  {
    nombre: 'TikTok', usuario: `@${TIENDA.tiktok}`, url: `https://www.tiktok.com/@${TIENDA.tiktok}`,
    icono: <path d="M14 3v12.2a3.9 3.9 0 1 1-3.9-3.9M14 3c.3 2.900 2.300 5 5.200 5.200" />,
  },
]

export function Footer() {
  return (
    <footer className="bg-humo">
      <div className="contenedor grid gap-x-16 gap-y-14 pt-20 pb-28 md:grid-cols-2 lg:grid-cols-[minmax(0,6fr)_minmax(0,3fr)_minmax(0,3fr)]">
        <div className="md:col-span-2 lg:col-span-1 lg:max-w-[560px]"><Boletin /></div>
        <nav aria-label="Pie de página">
          <ul>
            {SECCIONES.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} onClick={(e) => { e.preventDefault(); irA(s.id) }} className="inline-block py-1.5 text-marfil/85 transition-colors hover:text-champan">{s.nombre}</a></li>
            ))}
          </ul>
        </nav>
        <ul>
          {REDES.map((r) => (
            <li key={r.nombre}>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 py-2">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0 text-oro">{r.icono}</svg>
                <span><span className="block leading-tight transition-colors group-hover:text-champan">{r.nombre}</span><span className="text-[15px] text-arena">{r.usuario}</span></span>
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-end justify-between gap-8 pt-6 md:col-span-2 lg:col-span-3">
          <div className="flex items-center gap-6">
            <img src="./monograma.webp" alt="" width={558} height={506} loading="lazy" className="h-20 w-auto md:h-28" />
            <img src="./tyrus-essence.webp" alt={TIENDA.nombre} width={754} height={200} loading="lazy" className="h-12 w-auto md:h-[72px]" />
          </div>
          <p className="text-[15px] text-arena">© {new Date().getFullYear()} {TIENDA.nombre}</p>
        </div>
      </div>
    </footer>
  )
}
