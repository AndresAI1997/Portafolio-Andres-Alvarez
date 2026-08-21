import { Link } from 'react-router-dom'
import { ArrowUpRight, Star } from 'lucide-react'

import { useI18n } from '@/context/i18n'
import { asset } from '@/lib/assets'
import type { Project } from '@shared/types'

export function ProjectCard({ project }: { project: Project }) {
  const { t, tr } = useI18n()

  return (
    <article className="project-card">
      <Link to={`/proyectos/${project.id}`} className="project-card__media-link" tabIndex={-1}>
        <img
          src={asset(project.image)}
          alt=""
          className="project-card__image"
          loading="lazy"
          decoding="async"
          width={640}
          height={360}
        />
      </Link>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span className={`badge badge--${project.category}`}>
            {t.categories[project.category]}
          </span>
          <span className="project-card__year">{project.year}</span>
          {project.featured && (
            <span className="project-card__featured" title={t.projects.featured}>
              <Star size={13} aria-hidden="true" />
              <span className="visually-hidden">{t.projects.featured}</span>
            </span>
          )}
        </div>

        <h3 className="project-card__title">
          {/* El enlace envuelve sólo el título: así el nombre del enlace es
              descriptivo en la lista de enlaces de un lector de pantalla. */}
          <Link to={`/proyectos/${project.id}`} className="project-card__link">
            {tr(project.title)}
          </Link>
        </h3>

        <p className="project-card__summary">{tr(project.summary)}</p>

        <ul className="tag-list">
          {project.tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>

        <Link to={`/proyectos/${project.id}`} className="project-card__cta" tabIndex={-1}>
          {t.projects.viewDetail}
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
