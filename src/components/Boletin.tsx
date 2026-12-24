import { useState, type FormEvent } from 'react'
import { TIENDA } from '../config'

type Estado = 'inicio' | 'enviando' | 'listo' | 'invalido' | 'error' | 'inactivo'

const MENSAJES: Partial<Record<Estado, string>> = {
  listo: 'Listo, te avisaremos cuando llegue algo nuevo.',
  invalido: 'Escribe un correo completo, por ejemplo nombre@correo.com.',
  error: 'No se pudo guardar tu correo. Revisa tu conexión e inténtalo de nuevo.',
  inactivo: `El boletín aún no está activo. Mientras tanto, anunciamos lo nuevo en Instagram: @${TIENDA.instagram}.`,
}

export function Boletin() {
  const [email, setEmail] = useState('')
  const [estado, setEstado] = useState<Estado>('inicio')

  const enviar = async (e: FormEvent) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S{2,}$/.test(email.trim())) return setEstado('invalido')
    if (!TIENDA.boletinUrl) return setEstado('inactivo')
    setEstado('enviando')
    try {
      const r = await fetch(TIENDA.boletinUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      })
      if (!r.ok) throw new Error(String(r.status))
      setEmail('')
      setEstado('listo')
    } catch {
      setEstado('error')
    }
  }

  return (
    <form onSubmit={enviar} noValidate>
      <label htmlFor="boletin" className="block text-balance font-titulo text-[clamp(1.8rem,3vw,2.7rem)] leading-tight text-champan">Entérate primero de lo que llega</label>
      <div className="mt-6 flex border-b border-oro/60 focus-within:border-champan">
        <input
          id="boletin" type="email" autoComplete="email" placeholder="Tu correo" value={email}
          onChange={(e) => { setEmail(e.target.value); if (estado !== 'inicio') setEstado('inicio') }}
          aria-invalid={estado === 'invalido'} aria-describedby="boletin-estado"
          className="h-14 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-arena"
        />
        <button type="submit" disabled={estado === 'enviando'} className="h-14 px-2 text-champan transition-colors hover:text-marfil disabled:opacity-50">{estado === 'enviando' ? 'Guardando' : 'Suscribirme'}</button>
      </div>
      <p id="boletin-estado" aria-live="polite" className="mt-3 min-h-[3.2em] text-[15px] text-arena">{MENSAJES[estado]}</p>
    </form>
  )
}
