import { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom'

import { ErrorBoundary } from '@/components/ErrorBoundary'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import Home from '@/pages/Home'

// La portada se carga siempre, así que va en el bundle principal. El detalle y
// el 404 sólo se descargan si alguien navega hasta ellos.
const ProjectDetail = lazy(() => import('@/pages/ProjectDetail'))
const NotFound = lazy(() => import('@/pages/NotFound'))

export function App() {
  return (
    <div className="app-shell">
      <Header />
      <main id="contenido" tabIndex={-1}>
        <ErrorBoundary>
          <Suspense fallback={<div className="route-loading" aria-hidden="true" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/proyectos/:id" element={<ProjectDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  )
}
