import { Award, Briefcase } from 'lucide-react'

import { useI18n } from '@/context/i18n'
import { useReveal } from '@/hooks/useReveal'
import { certifications, experience } from '@shared/content/site'

/**
 * Experiencia laboral y certificaciones.
 *
 * Van en la misma sección porque responden la misma pregunta de quien contrata:
 * qué hizo esta persona fuera de la facultad. Separarlas dejaba dos secciones
 * cortas compitiendo por la misma atención.
 *
 * La lista de empleos es un `<ol>`: el orden es cronológico y significa algo, a
 * diferencia de las tarjetas de habilidades, donde el orden es arbitrario.
 */
export function Experience() {
  const { t, tr } = useI18n()
  const [ref, visible] = useReveal<HTMLElement>()

  return (
    <section
      className={`section reveal${visible ? ' is-visible' : ''}`}
      id="experiencia"
      ref={ref}
      aria-labelledby="titulo-experiencia"
    >
      <div className="section__header">
        <h2 id="titulo-experiencia" className="section__title">
          <span className="section__marker">04.</span> {t.experience.title}
        </h2>
        <p className="section__subtitle">{t.experience.subtitle}</p>
      </div>

      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.id} className="timeline__item">
            <span className="timeline__icon" aria-hidden="true">
              <Briefcase size={18} />
            </span>
            <div>
              <h3 className="timeline__role">{tr(job.role)}</h3>
              <p className="timeline__meta">
                <span>{tr(job.org)}</span>
                {/* El período va en una etiqueta de tiempo para que un lector de
                    pantalla no lo lea pegado al nombre de la organización. */}
                <span className="timeline__period">{job.period}</span>
              </p>
              <ul className="timeline__list">
                {tr(job.highlights).map((item) => (
                  <li key={item.slice(0, 32)}>{item}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="experience__heading">{t.experience.certifications}</h3>

      <ul className="cert-grid">
        {certifications.map((cert) => (
          <li key={cert.id} className="cert-card">
            <span className="cert-card__icon" aria-hidden="true">
              <Award size={18} />
            </span>
            <h4 className="cert-card__title">{tr(cert.name)}</h4>
            <p className="cert-card__issuer">
              {cert.issuer} · {t.experience.hours(cert.hours)}
            </p>
            <p className="cert-card__topics">{tr(cert.topics)}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
