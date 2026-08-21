import { createContext, useContext } from 'react'

export type ThemePreference = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'portafolio:theme'

export interface ThemeContextValue {
  /** Lo que eligió la persona, incluida la opción de seguir al sistema. */
  preference: ThemePreference
  /** El tema que efectivamente se está pintando. */
  theme: ResolvedTheme
  setPreference: (preference: ThemePreference) => void
  toggle: () => void
}

/**
 * El contexto y su hook viven separados del proveedor.
 *
 * Un archivo que exporta un componente y además valores que no lo son rompe el
 * Fast Refresh de Vite: al editarlo, React no puede preservar el estado y
 * recarga la página entera.
 */
export const ThemeContext = createContext<ThemeContextValue | null>(null)

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme debe usarse dentro de un <ThemeProvider>')
  }
  return context
}
