import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FilterX, Search, SearchX } from 'lucide-react'

import { ProjectCard } from '@/components/ProjectCard'
import { useI18n } from '@/context/i18n'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { useReveal } from '@/hooks/useReveal'
import { projects as allProjects } from '@shared/content/projects'
import { collectTags, filterProjects, sortProjects } from '@shared/lib/projectQuery'
import { PROJECT_CATEGORIES } from '@shared/types'
import type { ProjectCategory } from '@shared/types'

const TAG_LIMIT = 10

function parseCategory(value: string | null): ProjectCategory | null {
  return value && (PROJECT_CATEGORIES as readonly string[]).includes(value)
    ? (value as ProjectCategory)
    : null
}

/**
 * Catálogo de proyectos con búsqueda y filtros.
 *
 * El estado de los filtros vive en la URL (`?q=&tag=&cat=`) y no en `useState`:
 * así una búsqueda se puede compartir por link, el botón "atrás" del navegador
 * funciona como se espera y recargar la página no pierde el filtro puesto.
 */
export function Projects() {
  const { t } = useI18n()
  const [ref, visible] = useReveal<HTMLElement>()
  const [searchParams, setSearchParams] = useSearchParams()

  const urlQuery = searchParams.get('q') ?? ''
  const activeTag = searchParams.get('tag')
  const activeCategory = parseCategory(searchParams.get('cat'))

  // El input necesita responder instantáneamente aunque el filtrado espere.
  const [inputValue, setInputValue] = useState(urlQuery)
  const debouncedQuery = useDebouncedValue(inputValue, 250)

  /**
   * Último valor sincronizado entre el input y la URL.
   *
   * Sin esta referencia los dos efectos de abajo se pisan: al limpiar los
   * filtros la URL queda vacía, pero el valor con debounce todavía guarda lo
   * que se había tecleado y vuelve a escribirlo 250 ms después, deshaciendo la
   * limpieza. Recordar quién escribió último corta el ciclo.
   */
  const lastSynced = useRef(urlQuery)

  // input -> URL
  useEffect(() => {
    if (debouncedQuery === lastSynced.current) return
    lastSynced.current = debouncedQuery
    setSearchParams(
      (params) => {
        const next = new URLSearchParams(params)
        if (debouncedQuery) next.set('q', debouncedQuery)
        else next.delete('q')
        return next
      },
      // `replace` evita llenar el historial con una entrada por cada letra.
      { replace: true },
    )
  }, [debouncedQuery, setSearchParams])

  // URL -> input (botón atrás, paleta de comandos, enlace compartido)
  useEffect(() => {
    if (urlQuery === lastSynced.current) return
    lastSynced.current = urlQuery
    setInputValue(urlQuery)
  }, [urlQuery])

  const tags = useMemo(() => collectTags(allProjects).slice(0, TAG_LIMIT), [])

  const results = useMemo(
    () =>
      sortProjects(
        filterProjects(allProjects, {
          ...(debouncedQuery ? { q: debouncedQuery } : {}),
          ...(activeTag ? { tag: activeTag } : {}),
          ...(activeCategory ? { category: activeCategory } : {}),
        }),
      ),
    [debouncedQuery, activeTag, activeCategory],
  )

  const hasFilters = Boolean(urlQuery || activeTag || activeCategory)

  function updateParam(key: string, value: string | null) {
    setSearchParams((params) => {
      const next = new URLSearchParams(params)
      if (value) next.set(key, value)
      else next.delete(key)
      return next
    })
  }

  function clearFilters() {
    setInputValue('')
    lastSynced.current = ''
    setSearchParams((params) => {
      const next = new URLSearchParams(params)
      for (const key of ['q', 'tag', 'cat']) next.delete(key)
      return next
    })
  }

  return (
    <section
      className={`section reveal${visible ? ' is-visible' : ''}`}
      id="proyectos"
      ref={ref}
      aria-labelledby="titulo-proyectos"
    >
      <div className="section__header">
        <h2 id="titulo-proyectos" className="section__title">
          <span className="section__marker">02.</span> {t.projects.title}
        </h2>
        <p className="section__subtitle">{t.projects.subtitle}</p>
      </div>

      <div className="filters">
        <div className="filters__search">
          <Search size={18} aria-hidden="true" />
          <label className="visually-hidden" htmlFor="buscar-proyecto">
            {t.projects.search}
          </label>
          <input
            id="buscar-proyecto"
            type="search"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            placeholder={t.projects.searchPlaceholder}
            className="filters__input"
          />
        </div>

        <div className="filters__group" role="group" aria-label={t.projects.filterByCategory}>
          <button
            type="button"
            className={`chip${!activeCategory ? ' chip--active' : ''}`}
            aria-pressed={!activeCategory}
            onClick={() => updateParam('cat', null)}
          >
            {t.projects.all}
          </button>
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`chip${activeCategory === category ? ' chip--active' : ''}`}
              aria-pressed={activeCategory === category}
              onClick={() => updateParam('cat', activeCategory === category ? null : category)}
            >
              {t.categories[category]}
            </button>
          ))}
        </div>

        <div
          className="filters__group filters__group--tags"
          role="group"
          aria-label={t.projects.filterByTag}
        >
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`chip chip--tag${activeTag === tag ? ' chip--active' : ''}`}
              aria-pressed={activeTag === tag}
              onClick={() => updateParam('tag', activeTag === tag ? null : tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="filters__meta">
          {/* aria-live anuncia el nuevo recuento al filtrar sin mover el foco. */}
          <p className="filters__count" role="status" aria-live="polite">
            {t.projects.results(results.length)}
          </p>
          {hasFilters && (
            <button type="button" className="button button--quiet" onClick={clearFilters}>
              <FilterX size={16} aria-hidden="true" />
              {t.projects.clearFilters}
            </button>
          )}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="empty-state">
          <SearchX size={32} aria-hidden="true" />
          <p>{t.projects.empty}</p>
          <button type="button" className="button button--primary" onClick={clearFilters}>
            {t.projects.clearFilters}
          </button>
        </div>
      ) : (
        <ul className="projects-grid">
          {results.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
