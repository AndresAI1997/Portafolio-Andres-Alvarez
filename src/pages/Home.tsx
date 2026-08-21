import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'
import { Experience } from '@/components/sections/Experience'
import { GithubActivity } from '@/components/sections/GithubActivity'
import { Hero } from '@/components/sections/Hero'
import { Hobbies } from '@/components/sections/Hobbies'
import { Projects } from '@/components/sections/Projects'
import { Skills } from '@/components/sections/Skills'
import { ErrorBoundary } from '@/components/ErrorBoundary'

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams()
  const section = searchParams.get('section')

  /**
   * `?section=proyectos` desplaza hasta esa sección. Se hace por query param en
   * vez de por ancla `#` porque el hash está reservado para el enrutado, y de
   * paso cada sección queda con un enlace compartible.
   */
  useEffect(() => {
    if (!section) return
    const target = document.getElementById(section)
    if (!target) return

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' })

    // Mover el foco al destino: si no, quien navega por teclado sigue parado en
    // el enlace del menú y el siguiente Tab lo devuelve al principio.
    target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })

    // El parámetro ya cumplió su función; sacarlo evita que un refresh vuelva a
    // saltar y mantiene la URL limpia.
    setSearchParams(
      (params) => {
        const next = new URLSearchParams(params)
        next.delete('section')
        return next
      },
      { replace: true },
    )
  }, [section, setSearchParams])

  return (
    <>
      <Hero />
      <About />
      <ErrorBoundary>
        <Projects />
      </ErrorBoundary>
      <Skills />
      <Experience />
      <ErrorBoundary>
        <GithubActivity />
      </ErrorBoundary>
      <Hobbies />
      <Contact />
    </>
  )
}
