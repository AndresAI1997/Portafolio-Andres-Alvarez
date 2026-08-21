import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void): () => void {
  const media = window.matchMedia?.(QUERY)
  if (!media) return () => {}
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function getSnapshot(): boolean {
  return window.matchMedia?.(QUERY).matches ?? false
}

/**
 * Indica si la persona pidió reducir el movimiento en su sistema.
 *
 * Se lee con `useSyncExternalStore`, que es la forma que React expone para
 * suscribirse a un estado que vive fuera de React: evita el patrón de
 * `useState` + `useEffect`, que produce un render de más y puede mostrar el
 * valor equivocado en el primer pintado.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
