import { Languages, Moon, Sun } from 'lucide-react'

import { useI18n } from '@/context/i18n'
import { useTheme } from '@/context/theme'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const { t } = useI18n()
  const label = theme === 'dark' ? t.theme.light : t.theme.dark

  return (
    <button type="button" className="icon-button" onClick={toggle} aria-label={label} title={label}>
      {theme === 'dark' ? (
        <Sun size={18} aria-hidden="true" />
      ) : (
        <Moon size={18} aria-hidden="true" />
      )}
    </button>
  )
}

export function LanguageToggle() {
  const { locale, toggle, t } = useI18n()

  return (
    <button
      type="button"
      className="icon-button icon-button--wide"
      onClick={toggle}
      aria-label={`${t.language.toggle}: ${locale === 'es' ? 'English' : 'Español'}`}
      title={t.language.toggle}
    >
      <Languages size={18} aria-hidden="true" />
      {/* El texto muestra el idioma activo; el aria-label dice a cuál se cambia. */}
      <span className="icon-button__text">{locale.toUpperCase()}</span>
    </button>
  )
}
