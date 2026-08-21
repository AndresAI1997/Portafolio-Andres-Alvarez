import { LOCALES, PROJECT_CATEGORIES } from '../types'
import type { Locale, Project, ProjectCategory, ProjectQuery, ProjectStats } from '../types'

/**
 * Lógica de consulta de proyectos.
 *
 * Vive en `shared/` a propósito: la usa el servidor para resolver `/api/projects`
 * y también el cliente cuando la API no está disponible y cae al catálogo local.
 * Una sola implementación significa que ambos modos filtran exactamente igual.
 */

/** Normaliza para comparar sin tildes ni mayúsculas ("Análisis" ≈ "analisis"). */
export function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()
}

/** Texto sobre el que busca `q`: título, resumen y tags en todos los idiomas. */
function searchableText(project: Project): string {
  const parts: string[] = [...project.tags, project.category, String(project.year)]
  for (const locale of LOCALES) {
    parts.push(project.title[locale], project.summary[locale], ...project.description[locale])
  }
  return normalize(parts.join(' '))
}

export function isProjectCategory(value: unknown): value is ProjectCategory {
  return typeof value === 'string' && (PROJECT_CATEGORIES as readonly string[]).includes(value)
}

/**
 * Aplica los filtros de `query` en cascada. Todos los criterios se combinan con
 * AND; los ausentes simplemente no filtran.
 */
export function filterProjects(projects: readonly Project[], query: ProjectQuery = {}): Project[] {
  const term = query.q ? normalize(query.q) : ''
  const tag = query.tag ? normalize(query.tag) : ''

  return projects.filter((project) => {
    if (query.category && project.category !== query.category) return false
    if (query.featured !== undefined && project.featured !== query.featured) return false
    if (tag && !project.tags.some((t) => normalize(t) === tag)) return false
    if (term && !searchableText(project).includes(term)) return false
    return true
  })
}

/** Orden estable para la grilla: destacados primero, luego por año descendente. */
export function sortProjects(projects: readonly Project[]): Project[] {
  return [...projects].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1
    if (a.year !== b.year) return b.year - a.year
    return a.id.localeCompare(b.id)
  })
}

export function findProject(projects: readonly Project[], id: string): Project | undefined {
  return projects.find((project) => project.id === id)
}

/** Lista de tags únicos ordenada por frecuencia y después alfabéticamente. */
export function collectTags(projects: readonly Project[]): string[] {
  const counts = new Map<string, number>()
  for (const project of projects) {
    for (const tag of project.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1)
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tag]) => tag)
}

/** Agregados para la sección de métricas del portafolio. */
export function computeStats(projects: readonly Project[]): ProjectStats {
  const byCategory = Object.fromEntries(
    PROJECT_CATEGORIES.map((category) => [category, 0]),
  ) as Record<ProjectCategory, number>

  const tagCounts = new Map<string, number>()
  const yearCounts = new Map<number, number>()

  for (const project of projects) {
    byCategory[project.category] += 1
    yearCounts.set(project.year, (yearCounts.get(project.year) ?? 0) + 1)
    for (const tag of project.tags) {
      tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1)
    }
  }

  return {
    total: projects.length,
    byCategory,
    byTag: [...tagCounts.entries()]
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag)),
    byYear: [...yearCounts.entries()]
      .map(([year, count]) => ({ year, count }))
      .sort((a, b) => b.year - a.year),
  }
}

/** Resuelve un campo traducible cayendo al español si falta el idioma pedido. */
export function translate<T>(value: Record<Locale, T>, locale: Locale): T {
  return value[locale] ?? value.es
}
