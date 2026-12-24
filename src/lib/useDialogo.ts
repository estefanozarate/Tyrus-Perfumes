import { useEffect, useRef } from 'react'

const ENFOCABLES = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])'

/** Bloquea el scroll, atrapa el foco, cierra con Escape y devuelve el foco al salir. */
export function useDialogo<T extends HTMLElement>(cerrar: () => void) {
  const ref = useRef<T>(null)
  const alCerrar = useRef(cerrar)
  alCerrar.current = cerrar

  useEffect(() => {
    const previo = document.activeElement as HTMLElement | null
    const raiz = document.documentElement
    const ancho = window.innerWidth - raiz.clientWidth
    raiz.style.overflow = 'hidden'
    raiz.style.paddingRight = `${ancho}px`
    ref.current?.focus({ preventScroll: true })

    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === 'Escape') alCerrar.current()
      if (e.key !== 'Tab' || !ref.current) return
      const lista = [...ref.current.querySelectorAll<HTMLElement>(ENFOCABLES)].filter((n) => n.offsetParent)
      if (!lista.length) return
      const primero = lista[0]
      const ultimo = lista[lista.length - 1]
      const fuera = !ref.current.contains(document.activeElement) || document.activeElement === ref.current
      if (e.shiftKey && (document.activeElement === primero || fuera)) { e.preventDefault(); ultimo.focus() }
      else if (!e.shiftKey && (document.activeElement === ultimo || fuera)) { e.preventDefault(); primero.focus() }
    }
    document.addEventListener('keydown', alTeclear)
    return () => {
      document.removeEventListener('keydown', alTeclear)
      raiz.style.overflow = ''
      raiz.style.paddingRight = ''
      previo?.focus({ preventScroll: true })
    }
  }, [])

  return ref
}
