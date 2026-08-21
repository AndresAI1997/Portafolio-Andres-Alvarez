import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

import { GithubIcon, LinkedinIcon } from '@/components/BrandIcons'

import { CommandPalette } from '@/components/CommandPalette'
import { LanguageToggle, ThemeToggle } from '@/components/Toggles'
import { useI18n } from '@/context/i18n'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { asset } from '@/lib/assets'
import { contact, profile } from '@shared/content/site'

/** Secciones navegables de la portada, en orden de aparición. */
const SECTION_IDS = [
  'sobre-mi',
  'proyectos',
  'habilidades',
  'experiencia',
  'actividad',
  'contacto',
] as const

export function Header() {
  const { t } = useI18n()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const isHome = location.pathname === '/'
  const activeSection = useScrollSpy(SECTION_IDS)

  const navItems = [
    { id: 'sobre-mi', label: t.nav.about },
    { id: 'proyectos', label: t.nav.projects },
    { id: 'habilidades', label: t.nav.skills },
    { id: 'experiencia', label: t.nav.experience },
    { id: 'actividad', label: t.nav.activity },
    { id: 'contacto', label: t.nav.contact },
  ] as const

  return (
    <header className="site-header">
      <a className="skip-link" href="#contenido">
        {t.nav.skipToContent}
      </a>

      <div className="site-header__inner">
        <Link to="/" className="brand" aria-label={profile.name}>
          <img
            src={asset(profile.avatar)}
            alt=""
            width={40}
            height={40}
            className="brand__avatar"
            decoding="async"
          />
          <span className="brand__text">
            <span className="brand__name">{profile.name}</span>
            <span className="brand__role">{'<dev />'}</span>
          </span>
        </Link>

        <nav className={`site-nav${menuOpen ? ' site-nav--open' : ''}`} aria-label={t.nav.projects}>
          <ul className="site-nav__list">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  to={`/?section=${item.id}`}
                  className="site-nav__link"
                  // aria-current le dice al lector de pantalla dónde está parado,
                  // no sólo al ojo que ve el subrayado.
                  aria-current={isHome && activeSection === item.id ? 'location' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <CommandPalette />
          <a
            className="icon-button icon-button--brand"
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <GithubIcon size={18} />
          </a>
          <a
            className="icon-button icon-button--brand"
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={18} />
          </a>
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            className="icon-button site-header__menu"
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="menu-movil" className="mobile-menu" aria-label={t.nav.openMenu}>
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  to={`/?section=${item.id}`}
                  className="mobile-menu__link"
                  // El menú se cierra en el propio clic. Hacerlo con un efecto
                  // sobre la ruta era un render de más para algo que ya se sabe
                  // en el momento del evento.
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
