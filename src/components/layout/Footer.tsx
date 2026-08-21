import { Phone } from 'lucide-react'

import { GithubIcon, LinkedinIcon } from '@/components/BrandIcons'

import { useI18n } from '@/context/i18n'
import { contact, profile } from '@shared/content/site'

export function Footer() {
  const { t, tr } = useI18n()

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <p className="site-footer__name">{profile.name}</p>
          <p className="site-footer__role">{tr(profile.role)}</p>
          <p className="site-footer__location">{tr(profile.location)}</p>
        </div>

        <ul className="site-footer__links">
          <li>
            <a href={contact.github} target="_blank" rel="noopener noreferrer">
              <GithubIcon size={16} /> GitHub
            </a>
          </li>
          <li>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedinIcon size={16} /> LinkedIn
            </a>
          </li>
          <li>
            <a href={contact.phoneHref}>
              <Phone size={16} aria-hidden="true" /> {contact.phone}
            </a>
          </li>
        </ul>
      </div>

      <p className="site-footer__legal">
        © {new Date().getFullYear()} {profile.name} · {t.footer.builtWith}{' '}
        <a
          href="https://github.com/AndresAI1997/Portafolio-Andres-Alvarez"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.footer.source}
        </a>
      </p>
    </footer>
  )
}
