import { useEffect, useState } from 'react'

import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/**
 * Cuenta desde 0 hasta `target` al montar el componente.
 *
 * Usa `requestAnimationFrame` en lugar de `setInterval`: el navegador sincroniza
 * la animación con el refresco de pantalla y la pausa sola cuando la pestaña
 * pasa a segundo plano.
 *
 * Con movimiento reducido devuelve el número final directamente, sin tocar
 * estado: la animación es un adorno y el dato es lo que importa.
 */
export function useCountUp(target: number, durationMs = 900): number {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [animated, setAnimated] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion) return

    let frame = 0
    const start = performance.now()

    const step = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1)
      // easeOutCubic: arranca rapido y frena al llegar, que es como mejor se lee.
      const eased = 1 - Math.pow(1 - progress, 3)
      setAnimated(Math.round(target * eased))
      if (progress < 1) frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target, durationMs, prefersReducedMotion])

  return prefersReducedMotion ? target : animated
}
