/**
 * Tipos de dominio compartidos entre el cliente (React) y el servidor (Express).
 *
 * Tener una única definición evita que el contrato de la API se desincronice:
 * si acá cambia un campo, TypeScript rompe en ambos lados a la vez.
 */

export const LOCALES = ['es', 'en'] as const
export type Locale = (typeof LOCALES)[number]

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
}

/** Un valor con traducción a cada idioma soportado. */
export type Localized<T> = Record<Locale, T>

export const PROJECT_CATEGORIES = ['java', 'web', 'data', 'fullstack'] as const
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]

export type ProjectLinkKind = 'repo' | 'demo' | 'doc'

export interface ProjectLink {
  kind: ProjectLinkKind
  label: Localized<string>
  url: string
}

export interface Project {
  id: string
  title: Localized<string>
  /** Frase corta para la tarjeta del listado. */
  summary: Localized<string>
  /** Párrafos completos para la página de detalle. */
  description: Localized<string[]>
  /** Decisiones técnicas o resultados concretos. */
  highlights: Localized<string[]>
  image: string
  tags: string[]
  category: ProjectCategory
  year: number
  featured: boolean
  links: ProjectLink[]
  /** `owner/repo` en GitHub, para enriquecer con datos en vivo cuando existe. */
  repo?: string
}

export interface Skill {
  id: string
  variant: string
  icon: string
  title: Localized<string>
  items: Localized<string[]>
}

export interface Hobby {
  id: string
  variant: string
  icon: string
  title: Localized<string>
  text: Localized<string>
}

export interface TechSkill {
  name: string
  /** Nivel declarado 0-100. Es una autoevaluación, y la UI lo dice así. */
  level: number
  category: 'lenguaje' | 'frontend' | 'backend' | 'datos' | 'herramientas'
}

export interface Experience {
  id: string
  role: Localized<string>
  org: Localized<string>
  /** Texto libre y no fechas: un rango como "2020 – 2026" no necesita parseo. */
  period: string
  highlights: Localized<string[]>
}

export interface Certification {
  id: string
  name: Localized<string>
  issuer: string
  /** Carga horaria declarada por quien emite el certificado. */
  hours: number
  topics: Localized<string>
}

/* ------------------------------------------------------------------ *
 * Contrato de la API
 * ------------------------------------------------------------------ */

export interface ProjectQuery {
  /** Texto libre: busca en título, resumen y tags. */
  q?: string
  tag?: string
  category?: ProjectCategory
  featured?: boolean
}

export interface ProjectStats {
  total: number
  byCategory: Record<ProjectCategory, number>
  byTag: Array<{ tag: string; count: number }>
  byYear: Array<{ year: number; count: number }>
}

export interface ContactPayload {
  name: string
  email: string
  message: string
}

/** Envoltorio uniforme de toda respuesta correcta de la API. */
export interface ApiSuccess<T> {
  ok: true
  data: T
}

/** Envoltorio uniforme de todo error de la API. */
export interface ApiFailure {
  ok: false
  error: {
    code: string
    message: string
    /** Errores por campo, para pintarlos junto al input correspondiente. */
    fields?: Record<string, string>
  }
}

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure

/* ------------------------------------------------------------------ *
 * GitHub (datos en vivo)
 * ------------------------------------------------------------------ */

export interface GithubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  forks_count: number
  updated_at: string
  topics?: string[]
  fork: boolean
  archived: boolean
}

export interface GithubProfile {
  login: string
  name: string | null
  avatar_url: string
  html_url: string
  public_repos: number
  followers: number
  bio: string | null
}
