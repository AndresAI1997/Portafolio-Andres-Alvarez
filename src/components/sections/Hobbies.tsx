import { Activity, BookOpen, Code2, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { useI18n } from '@/context/i18n'
import { useReveal } from '@/hooks/useReveal'
import { asset } from '@/lib/assets'
import { hobbies } from '@shared/content/site'

const ICONS: Record<string, LucideIcon> = {
  code: Code2,
  activity: Activity,
  sparkles: Sparkles,
  book: BookOpen,
}

/** Imagen de fondo de cada tarjeta, por variante declarada en el contenido. */
const BACKGROUNDS: Record<string, string> = {
  dev: 'media/desarrollo.webp',
  sports: 'media/deporte.webp',
  anime: 'media/hobby-anime.webp',
  reading: 'media/hobby-lectura.webp',
}

export function Hobbies() {
  const { t, tr } = useI18n()
  const [ref, visible] = useReveal<HTMLElement>()

  return (
    <section
      className={`section reveal${visible ? ' is-visible' : ''}`}
      id="intereses"
      ref={ref}
      aria-labelledby="titulo-intereses"
    >
      <div className="section__header">
        <h2 id="titulo-intereses" className="section__title">
          <span className="section__marker">06.</span> {t.hobbies.title}
        </h2>
        <p className="section__subtitle">{t.hobbies.subtitle}</p>
      </div>

      <ul className="hobbies-grid">
        {hobbies.map((hobby) => {
          const Icon = ICONS[hobby.icon] ?? Code2
          const background = BACKGROUNDS[hobby.variant]
          return (
            <li
              key={hobby.id}
              className="hobby-card"
              style={background ? { backgroundImage: `url("${asset(background)}")` } : undefined}
            >
              <div className="hobby-card__content">
                <h3 className="hobby-card__title">
                  <Icon size={18} aria-hidden="true" />
                  {tr(hobby.title)}
                </h3>
                <p className="hobby-card__text">{tr(hobby.text)}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
