import { BarChart3, Bot, Globe, LayoutGrid, Server } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { useI18n } from '@/context/i18n'
import { useReveal } from '@/hooks/useReveal'
import { skills } from '@shared/content/site'

/** El contenido guarda un nombre de icono; el mapeo a componente vive en la UI. */
const ICONS: Record<string, LucideIcon> = {
  server: Server,
  layout: LayoutGrid,
  chart: BarChart3,
  globe: Globe,
  bot: Bot,
}

export function Skills() {
  const { t, tr } = useI18n()
  const [ref, visible] = useReveal<HTMLElement>()

  return (
    <section
      className={`section reveal${visible ? ' is-visible' : ''}`}
      id="habilidades"
      ref={ref}
      aria-labelledby="titulo-habilidades"
    >
      <div className="section__header">
        <h2 id="titulo-habilidades" className="section__title">
          <span className="section__marker">03.</span> {t.skills.title}
        </h2>
        <p className="section__subtitle">{t.skills.subtitle}</p>
      </div>

      <ul className="skills-grid">
        {skills.map((skill, index) => {
          const Icon = ICONS[skill.icon] ?? Server
          return (
            <li
              key={skill.id}
              className="skill-card"
              // Escalonar la entrada por índice guía la mirada de arriba abajo.
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <span className="skill-card__icon" aria-hidden="true">
                <Icon size={20} />
              </span>
              <h3 className="skill-card__title">{tr(skill.title)}</h3>
              <ul className="skill-card__list">
                {tr(skill.items).map((item) => (
                  <li key={item.slice(0, 32)}>{item}</li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
