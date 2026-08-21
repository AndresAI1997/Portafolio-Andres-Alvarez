import { AlertTriangle, ExternalLink, GitFork, RefreshCw, Star, Users } from 'lucide-react'

import { useI18n } from '@/context/i18n'
import { useGithubActivity } from '@/hooks/useGithub'
import { useReveal } from '@/hooks/useReveal'
import { profile } from '@shared/content/site'

/** Fecha relativa ("hace 3 días") sin dependencias, usando la API del navegador. */
function useRelativeTime(locale: string) {
  const formatter = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })

  return (isoDate: string): string => {
    const diffMs = Date.parse(isoDate) - Date.now()
    const units: Array<[Intl.RelativeTimeFormatUnit, number]> = [
      ['year', 1000 * 60 * 60 * 24 * 365],
      ['month', 1000 * 60 * 60 * 24 * 30],
      ['day', 1000 * 60 * 60 * 24],
      ['hour', 1000 * 60 * 60],
      ['minute', 1000 * 60],
    ]

    for (const [unit, ms] of units) {
      if (Math.abs(diffMs) >= ms) {
        return formatter.format(Math.round(diffMs / ms), unit)
      }
    }
    return formatter.format(0, 'minute')
  }
}

function RepoSkeleton() {
  return (
    <li className="repo-card repo-card--skeleton" aria-hidden="true">
      <div className="skeleton skeleton--title" />
      <div className="skeleton skeleton--text" />
      <div className="skeleton skeleton--text skeleton--short" />
    </li>
  )
}

/**
 * Sección alimentada en vivo por la API pública de GitHub.
 *
 * Cubre los tres estados que toda carga remota tiene que contemplar: esqueletos
 * mientras llega la respuesta, un mensaje accionable si falla, y el contenido.
 */
export function GithubActivity() {
  const { t, locale } = useI18n()
  const [ref, visible] = useReveal<HTMLElement>()
  const {
    profile: ghProfile,
    repos,
    loading,
    errorKind,
    reload,
  } = useGithubActivity(profile.githubUser)
  const relative = useRelativeTime(locale)

  return (
    <section
      className={`section reveal${visible ? ' is-visible' : ''}`}
      id="actividad"
      ref={ref}
      aria-labelledby="titulo-actividad"
    >
      <div className="section__header">
        <h2 id="titulo-actividad" className="section__title">
          <span className="section__marker">04.</span> {t.activity.title}
        </h2>
        <p className="section__subtitle">{t.activity.subtitle}</p>
      </div>

      {ghProfile && (
        <div className="gh-profile">
          <img
            src={ghProfile.avatar_url}
            alt=""
            width={56}
            height={56}
            className="gh-profile__avatar"
            loading="lazy"
          />
          <div>
            <p className="gh-profile__login">@{ghProfile.login}</p>
            <p className="gh-profile__meta">
              {ghProfile.public_repos} {t.activity.repos} · <Users size={13} aria-hidden="true" />{' '}
              {ghProfile.followers} {t.activity.followers}
            </p>
          </div>
          <a
            className="button button--quiet"
            href={ghProfile.html_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.activity.viewProfile}
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      )}

      {errorKind ? (
        <div className="callout callout--warning" role="alert">
          <AlertTriangle size={20} aria-hidden="true" />
          <p>{errorKind === 'rate-limit' ? t.activity.rateLimited : t.activity.error}</p>
          <button type="button" className="button button--quiet" onClick={reload}>
            <RefreshCw size={15} aria-hidden="true" />
            {t.activity.retry}
          </button>
        </div>
      ) : (
        <ul className="repos-grid">
          {loading
            ? // Las tarjetas fantasma reservan el mismo alto que las reales, así
              // el contenido no salta cuando llega la respuesta.
              Array.from({ length: 6 }, (_, index) => <RepoSkeleton key={index} />)
            : repos.map((repo) => (
                <li key={repo.id} className="repo-card">
                  <a
                    className="repo-card__title"
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {repo.name}
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  {repo.description && <p className="repo-card__desc">{repo.description}</p>}
                  <div className="repo-card__meta">
                    {repo.language && (
                      <span className="repo-card__lang">
                        <span className="repo-card__dot" aria-hidden="true" />
                        {repo.language}
                      </span>
                    )}
                    <span title={`${repo.stargazers_count} ${t.activity.stars}`}>
                      <Star size={13} aria-hidden="true" /> {repo.stargazers_count}
                    </span>
                    <span title={`${repo.forks_count} ${t.activity.forks}`}>
                      <GitFork size={13} aria-hidden="true" /> {repo.forks_count}
                    </span>
                    <time dateTime={repo.updated_at} className="repo-card__updated">
                      {t.activity.updated} {relative(repo.updated_at)}
                    </time>
                  </div>
                </li>
              ))}
        </ul>
      )}

      {loading && (
        <p className="visually-hidden" role="status">
          {t.activity.loading}
        </p>
      )}
    </section>
  )
}
