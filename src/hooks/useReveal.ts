import { useEffect, useRef, useState } from 'react'

/**
 * Devuelve una ref y un booleano que pasa a `true` la primera vez que el
 * elemento entra en pantalla, para animar la aparición de las secciones.
 *
 * Deja de observar apenas se activa: la animación es de entrada y no tiene
 * sentido seguir pagando callbacks de scroll el resto de la visita.
 */
export function useReveal<T extends HTMLElement = HTMLElement>(threshold = 0.12) {
  const ref = useRef<T>(null)
  // Sin IntersectionObserver (navegadores viejos, jsdom en los tests) el
  // contenido arranca visible: la animación es un adorno, el contenido no.
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        }
      },
      { threshold },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, visible] as const
}
