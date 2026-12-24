import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { PERFUMES, type Familia } from '../data/perfumes'
import { resumen, type Linea, type Tamano } from './precios'

const CLAVE = 'tyrus-carrito'

function leerCarrito(): Linea[] {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE) ?? '[]')
    if (!Array.isArray(datos)) return []
    return datos.filter(
      (l) => PERFUMES.some((p) => p.id === l?.id) && ['5', '10', 'frasco'].includes(l.tamano) && Number.isInteger(l.cantidad) && l.cantidad > 0,
    )
  } catch {
    return []
  }
}

function usarTienda() {
  const [lineas, setLineas] = useState<Linea[]>(leerCarrito)
  const [carritoAbierto, setCarritoAbierto] = useState(false)
  const [detalle, setDetalle] = useState<string | null>(null)
  const [familia, setFamilia] = useState<Familia | null>(null)
  const [aviso, setAviso] = useState<{ texto: string; clave: number } | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(lineas))
    } catch {
      /* navegación privada: el carrito vive solo en memoria */
    }
  }, [lineas])

  const agregar = useCallback((nuevas: { id: string; tamano: Tamano }[]) => {
    setLineas((previas) => {
      const copia = previas.map((l) => ({ ...l }))
      for (const n of nuevas) {
        const igual = copia.find((l) => l.id === n.id && l.tamano === n.tamano)
        if (igual) igual.cantidad++
        else copia.push({ ...n, cantidad: 1 })
      }
      return copia
    })
  }, [])

  const cambiarCantidad = useCallback((id: string, tamano: Tamano, cantidad: number) => {
    setLineas((previas) =>
      cantidad < 1
        ? previas.filter((l) => l.id !== id || l.tamano !== tamano)
        : previas.map((l) => (l.id === id && l.tamano === tamano ? { ...l, cantidad } : l)),
    )
  }, [])

  const avisar = useCallback((texto: string) => setAviso({ texto, clave: Date.now() }), [])
  const totales = useMemo(() => resumen(lineas), [lineas])

  return {
    lineas, totales, agregar, cambiarCantidad,
    carritoAbierto, setCarritoAbierto,
    detalle, setDetalle,
    familia, setFamilia,
    aviso, avisar, cerrarAviso: () => setAviso(null),
  }
}

const Contexto = createContext<ReturnType<typeof usarTienda> | null>(null)

export function ProveedorTienda({ children }: { children: ReactNode }) {
  return <Contexto value={usarTienda()}>{children}</Contexto>
}

export function useTienda() {
  const valor = useContext(Contexto)
  if (!valor) throw new Error('useTienda debe usarse dentro de ProveedorTienda')
  return valor
}

export const irA = (id: string) => {
  const suave = !matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: suave ? 'smooth' : 'auto' })
}
