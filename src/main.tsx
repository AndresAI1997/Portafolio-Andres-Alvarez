import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'

import { App } from '@/App'
import { I18nProvider } from '@/context/I18nContext'
import { ThemeProvider } from '@/context/ThemeContext'
import '@/styles/index.css'

const container = document.getElementById('root')
if (!container) {
  throw new Error('No se encontró el nodo #root en index.html')
}

/**
 * Se usa HashRouter y no BrowserRouter porque el sitio se publica en GitHub
 * Pages, que sirve archivos estáticos: al recargar `/proyectos/kiosko` el
 * servidor buscaría ese archivo y devolvería 404. Con el hash, el enrutado
 * queda del lado del cliente y cualquier URL es compartible y recargable.
 */
createRoot(container).render(
  <StrictMode>
    <ThemeProvider>
      <I18nProvider>
        <HashRouter>
          <App />
        </HashRouter>
      </I18nProvider>
    </ThemeProvider>
  </StrictMode>,
)
