import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { I18nContext, LOCALE_STORAGE_KEY } from './i18n'
import type { I18nContextValue } from './i18n'
import { dictionaries } from '@shared/content/ui'
import { isLocale } from '@shared/types'
import type { Locale, Localized } from '@shared/types'

/** Preferencia guardada > idioma del navegador > español. */
function detectLocale(): Locale {
  try {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY)
    if (isLocale(stored)) return stored
  } catch {
    // Storage no disponible: seguimos con la detección del navegador.
  }
  const navigatorLanguage = navigator.language?.slice(0, 2).toLowerCase()
  return navigatorLanguage === 'en' ? 'en' : 'es'
}

export function I18nProvider({
  children,
  initialLocale,
}: {
  children: ReactNode
  initialLocale?: Locale
}) {
  const [locale, setLocaleState] = useState<Locale>(() => initialLocale ?? detectLocale())

  // Mantener `lang` sincronizado importa para lectores de pantalla y para que
  // el navegador ofrezca traducir la página con el idioma correcto.
  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, next)
    } catch {
      // Sin persistencia el idioma vale para la sesión actual.
    }
  }, [])

  const toggle = useCallback(() => {
    setLocale(locale === 'es' ? 'en' : 'es')
  }, [locale, setLocale])

  const value = useMemo<I18nContextValue>(() => {
    const dictionary = dictionaries[locale]
    return {
      locale,
      setLocale,
      toggle,
      t: dictionary,
      tr: <T,>(field: Localized<T>) => field[locale] ?? field.es,
    }
  }, [locale, setLocale, toggle])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
