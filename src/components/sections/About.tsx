import { useMemo, useState } from 'react'

import { useI18n } from '@/context/i18n'
import { useReveal } from '@/hooks/useReveal'
import { profile, techSkills } from '@shared/content/site'
import type { TechSkill } from '@shared/types'

const CATEGORY_ORDER: TechSkill['category'][] = [
  'lenguaje',
  'frontend',
  'backend',
  'datos',
  'herramientas',
]

const CATEGORY_LABEL: Record<TechSkill['category'], { es: string; en: string }> = {
  lenguaje: { es: 'Lenguajes', en: 'Languages' },
  frontend: { es: 'Frontend', en: 'Frontend' },
  backend: { es: 'Backend', en: 'Backend' },
  datos: { es: 'Datos', en: 'Data' },
  herramientas: { es: 'Herramientas', en: 'Tooling' },
}

export function About() {
  const { t, tr, locale } = useI18n()
  const [ref, visible] = useReveal<HTMLElement>()
  const [activeCategory, setActiveCategory] = useState<TechSkill['category'] | 'todas'>('todas')

  const grouped = useMemo(() => {
    const filtered =
      activeCategory === 'todas'
        ? techSkills
        : techSkills.filter((skill) => skill.category === activeCategory)
    return [...filtered].sort((a, b) => b.level - a.level)
  }, [activeCategory])

  return (
    <section
      className={`section reveal${visible ? ' is-visible' : ''}`}
      id="sobre-mi"
      ref={ref}
      aria-labelledby="titulo-sobre-mi"
    >
      <div className="section__header">
        <h2 id="titulo-sobre-mi" className="section__title">
          <span className="section__marker">01.</span> {t.about.title}
        </h2>
      </div>

      <div className="about">
        <div className="about__text">
          {tr(profile.about).map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>

        <div className="about__stack">
          <h3 className="about__stack-title">{t.about.stackTitle}</h3>

          <div className="chip-row" role="group" aria-label={t.about.stackTitle}>
            <button
              type="button"
              className={`chip${activeCategory === 'todas' ? ' chip--active' : ''}`}
              aria-pressed={activeCategory === 'todas'}
              onClick={() => setActiveCategory('todas')}
            >
              {locale === 'es' ? 'Todas' : 'All'}
            </button>
            {CATEGORY_ORDER.map((category) => (
              <button
                key={category}
                type="button"
                className={`chip${activeCategory === category ? ' chip--active' : ''}`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {CATEGORY_LABEL[category][locale]}
              </button>
            ))}
          </div>

          <ul className="skill-bars">
            {grouped.map((skill) => (
              <li key={skill.name} className="skill-bar">
                <div className="skill-bar__head">
                  <span className="skill-bar__name">{skill.name}</span>
                  <span className="skill-bar__value">{skill.level}%</span>
                </div>
                {/* La barra es decorativa: el valor ya está escrito al lado en
                    texto, así que el lector de pantalla no necesita repetirlo. */}
                <div className="skill-bar__track" aria-hidden="true">
                  <div
                    className="skill-bar__fill"
                    style={{ width: visible ? `${skill.level}%` : '0%' }}
                  />
                </div>
              </li>
            ))}
          </ul>

          <p className="about__note">{t.about.levelNote}</p>
        </div>
      </div>
    </section>
  )
}
