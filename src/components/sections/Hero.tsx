import { Link } from 'react-router-dom'
import { ArrowDown, Download, FolderGit2 } from 'lucide-react'

import { useI18n } from '@/context/i18n'
import { useCountUp } from '@/hooks/useCountUp'
import { asset } from '@/lib/assets'
import { profile, techSkills } from '@shared/content/site'
import { projects } from '@shared/content/projects'

function Stat({ value, label }: { value: number; label: string }) {
  const animated = useCountUp(value)
  return (
    <div className="hero__stat">
      <span className="hero__stat-value">{animated}</span>
      <span className="hero__stat-label">{label}</span>
    </div>
  )
}

export function Hero() {
  const { t, tr } = useI18n()
  const yearsStudying = new Date().getFullYear() - 2021

  return (
    <section className="hero" id="inicio">
      <div className="hero__content">
        <p className="hero__badge">
          <span className="hero__pulse" aria-hidden="true" />
          {t.hero.available}
        </p>

        <h1 className="hero__title">{profile.name}</h1>
        <p className="hero__role">{tr(profile.role)}</p>
        <p className="hero__tagline">{tr(profile.tagline)}</p>

        <div className="hero__actions">
          <Link className="button button--primary" to="/?section=proyectos">
            <FolderGit2 size={18} aria-hidden="true" />
            {t.hero.viewProjects}
          </Link>
          <a
            className="button button--ghost"
            href={asset(profile.cvUrl)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Download size={18} aria-hidden="true" />
            {t.hero.downloadCv}
          </a>
        </div>

        <div className="hero__stats">
          <Stat value={projects.length} label={t.hero.statsProjects} />
          <Stat value={techSkills.length} label={t.hero.statsTech} />
          <Stat value={yearsStudying} label={t.hero.statsYears} />
        </div>
      </div>

      <div className="hero__media">
        <img
          src={asset(profile.portrait)}
          alt={`${profile.name} — ${tr(profile.role)}`}
          className="hero__portrait"
          width={420}
          height={420}
          // Es la imagen principal sobre la línea de flote: cargarla con
          // prioridad alta y sin diferir mejora el LCP.
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <a className="hero__scroll" href="#sobre-mi" aria-hidden="true" tabIndex={-1}>
        <ArrowDown size={16} />
        {t.hero.scrollHint}
      </a>
    </section>
  )
}
