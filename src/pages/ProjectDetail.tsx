import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, BookOpen, ExternalLink, Star } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { GithubIcon } from '@/components/BrandIcons'

import { useI18n } from '@/context/i18n'
import { asset } from '@/lib/assets'
import { projects } from '@shared/content/projects'
import { findProject } from '@shared/lib/projectQuery'
import type { ProjectLinkKind } from '@shared/types'

type IconComponent = LucideIcon | ((props: { size?: number }) => React.ReactElement)

const LINK_ICONS: Record<ProjectLinkKind, IconComponent> = {
  repo: GithubIcon,
  demo: ExternalLink,
  doc: BookOpen,
}

export default function ProjectDetail() {
  const { id = '' } = useParams()
  const { t, tr } = useI18n()
  const project = findProject(projects, id)

  // Al abrir un detalle desde la grilla la página conserva el scroll anterior:
  // hay que llevarla arriba y anunciar el título nuevo.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [id])

  useEffect(() => {
    const previous = document.title
    if (project) {
      document.title = `${tr(project.title)} — Andrés Álvarez`
    }
    return () => {
      document.title = previous
    }
  }, [project, tr])

  if (!project) {
    return (
      <div className="section">
        <div className="empty-state">
          <p>{t.projects.notFound}</p>
          <Link className="button button--primary" to="/?section=proyectos">
            {t.projects.backToProjects}
          </Link>
        </div>
      </div>
    )
  }

  return (
    <article className="section project-detail">
      <Link className="button button--quiet project-detail__back" to="/?section=proyectos">
        <ArrowLeft size={16} aria-hidden="true" />
        {t.projects.backToProjects}
      </Link>

      <header className="project-detail__header">
        <div className="project-detail__meta">
          <span className={`badge badge--${project.category}`}>
            {t.categories[project.category]}
          </span>
          <span>{project.year}</span>
          {project.featured && (
            <span className="project-card__featured">
              <Star size={13} aria-hidden="true" /> {t.projects.featured}
            </span>
          )}
        </div>
        <h1 className="project-detail__title">{tr(project.title)}</h1>
        <p className="project-detail__summary">{tr(project.summary)}</p>
      </header>

      <img
        className="project-detail__image"
        src={asset(project.image)}
        alt={tr(project.title)}
        width={1200}
        height={675}
        decoding="async"
      />

      <div className="project-detail__body">
        <div className="project-detail__description">
          {tr(project.description).map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}

          <h2>{t.projects.highlights}</h2>
          <ul className="project-detail__highlights">
            {tr(project.highlights).map((item) => (
              <li key={item.slice(0, 32)}>{item}</li>
            ))}
          </ul>
        </div>

        <aside className="project-detail__aside">
          <h2 className="project-detail__aside-title">{t.projects.stack}</h2>
          <ul className="tag-list">
            {project.tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>

          <div className="project-detail__links">
            {project.links.map((link) => {
              const Icon = LINK_ICONS[link.kind]
              return (
                <a
                  key={link.url}
                  className="button button--primary"
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon size={16} />
                  {tr(link.label)}
                </a>
              )
            })}
          </div>
        </aside>
      </div>
    </article>
  )
}
