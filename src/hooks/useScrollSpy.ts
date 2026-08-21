import { useEffect, useState } from 'react'

/**
 * Devuelve el id de la sección visible, para resaltar el enlace correspondiente
 * en la navegación.
 *
 * Usa IntersectionObserver en vez de escuchar `scroll`: el navegador hace el
 * cálculo fuera del hilo principal y no hay que estrangular nada a mano.
 */
export function useScrollSpy(sectionIds: readonly string[], offset = 96): string | null {
  const [activeId, setActiveId] = useState<string | null>(sectionIds[0] ?? null)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)

    if (elements.length === 0) return

    const visible = new Set<string>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        // Entre varias secciones visibles gana la primera en orden de documento,
        // que es la que la persona está leyendo arriba de la pantalla.
        const firstVisible = sectionIds.find((id) => visible.has(id))
        if (firstVisible) setActiveId(firstVisible)
      },
      { rootMargin: `-${offset}px 0px -55% 0px`, threshold: 0 },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [sectionIds, offset])

  return activeId
}
