import { createContext, useContext } from 'react'

import type { Dictionary } from '@shared/content/ui'
import type { Locale, Localized } from '@shared/types'

export const LOCALE_STORAGE_KEY = 'portafolio:locale'

export interface I18nContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  toggle: () => void
  /** Diccionario de textos de interfaz del idioma activo. */
  t: Dictionary
  /** Resuelve un campo traducible del contenido (proyectos, skills, etc.). */
  tr: <T>(value: Localized<T>) => T
}

/** Igual que en el tema: contexto y hook separados del proveedor. */
export const I18nContext = createContext<I18nContextValue | null>(null)

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n debe usarse dentro de un <I18nProvider>')
  }
  return context
}
