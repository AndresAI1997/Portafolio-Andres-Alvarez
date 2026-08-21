import { projects as localProjects } from '@shared/content/projects'
import {
  collectTags,
  computeStats,
  filterProjects,
  findProject,
  sortProjects,
} from '@shared/lib/projectQuery'
import type {
  ApiResponse,
  ContactPayload,
  Project,
  ProjectQuery,
  ProjectStats,
} from '@shared/types'

/**
 * Cliente de la API con degradación elegante.
 *
 * El sitio se publica como estático en GitHub Pages, donde no hay backend. En
 * ese caso cada método cae al catálogo local usando exactamente la misma lógica
 * de filtrado que usa el servidor (`shared/lib/projectQuery`), así que el
 * resultado es idéntico y la UI no necesita saber en qué modo está corriendo.
 */

const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, '') ?? ''
const TIMEOUT_MS = 4000

export class ApiError extends Error {
  constructor(
    readonly code: string,
    message: string,
    readonly fields?: Record<string, string>,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

/** `true` cuando hay un backend configurado al que valga la pena consultar. */
export function hasBackend(): boolean {
  return API_URL.length > 0
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  // Sin timeout, una API caída deja la UI colgada en "cargando" para siempre.
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const response = await fetch(`${API_URL}${path}`, {
      ...init,
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json', ...init?.headers },
    })

    const body = (await response.json()) as ApiResponse<T>
    if (!body.ok) {
      throw new ApiError(body.error.code, body.error.message, body.error.fields)
    }
    return body.data
  } finally {
    clearTimeout(timer)
  }
}

export interface ProjectListResult {
  items: Project[]
  total: number
  tags: string[]
}

/** Resuelve el listado con el catálogo compilado en el bundle. */
function localProjectList(query: ProjectQuery): ProjectListResult {
  const items = sortProjects(filterProjects(localProjects, query))
  return { items, total: items.length, tags: collectTags(localProjects) }
}

function toSearchParams(query: ProjectQuery): string {
  const params = new URLSearchParams()
  if (query.q) params.set('q', query.q)
  if (query.tag) params.set('tag', query.tag)
  if (query.category) params.set('category', query.category)
  if (query.featured !== undefined) params.set('featured', String(query.featured))
  const serialized = params.toString()
  return serialized ? `?${serialized}` : ''
}

export const api = {
  async listProjects(query: ProjectQuery = {}): Promise<ProjectListResult> {
    if (!hasBackend()) return localProjectList(query)
    try {
      return await requestJson<ProjectListResult>(`/api/projects${toSearchParams(query)}`)
    } catch {
      // Si el backend falla, el sitio sigue siendo usable con datos locales.
      return localProjectList(query)
    }
  },

  async getProject(id: string): Promise<Project | undefined> {
    if (!hasBackend()) return findProject(localProjects, id)
    try {
      return await requestJson<Project>(`/api/projects/${encodeURIComponent(id)}`)
    } catch {
      return findProject(localProjects, id)
    }
  },

  async getStats(): Promise<ProjectStats> {
    if (!hasBackend()) return computeStats(localProjects)
    try {
      const data = await requestJson<{ projects: ProjectStats }>('/api/stats')
      return data.projects
    } catch {
      return computeStats(localProjects)
    }
  },

  /**
   * A diferencia de las lecturas, el envío del formulario no tiene fallback
   * silencioso: si no hay backend hay que decírselo a quien escribe, no fingir
   * que el mensaje salió.
   */
  async sendContact(payload: ContactPayload & { website?: string }): Promise<{ id: string }> {
    if (!hasBackend()) {
      throw new ApiError('NO_BACKEND', 'No hay un servidor de contacto configurado.')
    }
    return requestJson<{ id: string }>('/api/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },
}
