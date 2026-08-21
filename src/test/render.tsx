import { render } from '@testing-library/react'
import type { RenderOptions, RenderResult } from '@testing-library/react'
import type { ReactElement, ReactNode } from 'react'
import { MemoryRouter } from 'react-router-dom'

import { I18nProvider } from '@/context/I18nContext'
import { ThemeProvider } from '@/context/ThemeContext'
import type { Locale } from '@shared/types'

interface Options extends Omit<RenderOptions, 'wrapper'> {
  locale?: Locale
  route?: string
}

/**
 * Renderiza un componente con los proveedores que la app le da en producción.
 *
 * Repetir el árbol de contextos en cada test lo vuelve ruidoso y frágil: si
 * mañana se agrega un proveedor, se toca sólo este archivo.
 */
export function renderWithProviders(
  ui: ReactElement,
  { locale = 'es', route = '/', ...options }: Options = {},
): RenderResult {
  function Wrapper({ children }: { children: ReactNode }) {
    return (
      <ThemeProvider>
        <I18nProvider initialLocale={locale}>
          <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
        </I18nProvider>
      </ThemeProvider>
    )
  }

  return render(ui, { wrapper: Wrapper, ...options })
}

export * from '@testing-library/react'
