import { TIENDA } from '../config'
import { useTienda } from '../lib/tienda'

/** Botón flotante: abre WhatsApp con el saludo escrito. En escritorio se despliega al pasar el cursor. */
export function BotonWhatsapp() {
  const { aviso } = useTienda()
  if (!TIENDA.whatsapp) return null

  return (
    <a
      href={`https://wa.me/${TIENDA.whatsapp}?text=${encodeURIComponent(TIENDA.whatsappSaludo)}`}
      target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp"
      className={`group fixed right-4 bottom-4 z-40 flex h-[58px] items-center rounded-full bg-champan text-noche shadow-[0_0_0_5px_rgb(6_4_3/0.55),0_14px_34px_rgb(0_0_0/0.5)] transition-[translate,background-color] duration-500 ease-seda hover:bg-marfil md:right-7 md:bottom-7 ${aviso ? 'max-md:-translate-y-20' : ''}`}
    >
      <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-500 ease-seda group-focus-visible:grid-cols-[1fr] md:group-hover:grid-cols-[1fr]">
        <span className="overflow-hidden font-medium whitespace-nowrap"><span className="block pl-6">Escríbenos</span></span>
      </span>
      <span className="grid size-[58px] place-items-center">
        <svg viewBox="0 0 24 24" width="29" height="29" aria-hidden>
          <path d="M3.300 20.700l1.250-4.500A8.750 8.750 0 1 1 8 19.500z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8.900 7.300c-.3-.02-.62.05-.86.3-.45.46-.9 1.1-.84 2.050.08 1.250.82 2.550 1.950 3.800 1.250 1.350 2.750 2.350 4.350 2.700 1.050.22 2.050-.2 2.600-.93.28-.38.36-.85.27-1.200-.04-.17-.15-.28-.3-.36l-1.800-.88c-.25-.12-.5-.06-.67.15l-.65.8c-.13.15-.32.2-.5.12-1.250-.52-2.250-1.450-2.870-2.600-.1-.18-.07-.36.06-.51l.55-.65c.14-.17.18-.38.1-.58l-.76-1.830c-.1-.25-.32-.37-.63-.38z" fill="currentColor" />
        </svg>
      </span>
    </a>
  )
}
