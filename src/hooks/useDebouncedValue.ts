import { useEffect, useState } from 'react'

/**
 * Retrasa la propagación de un valor que cambia rápido.
 *
 * Se usa en el buscador de proyectos: filtrar en cada tecla vuelve a renderizar
 * la grilla entera con cada pulsación, y a 250 ms el resultado se siente igual
 * de inmediato con una fracción del trabajo.
 */
export function useDebouncedValue<T>(value: T, delayMs = 250): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs)
    // Cada cambio cancela el temporizador anterior: sólo sobrevive el último.
    return () => clearTimeout(timer)
  }, [value, delayMs])

  return debounced
}
