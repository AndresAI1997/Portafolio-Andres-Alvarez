import { useCallback, useEffect, useState } from 'react'

import type { GithubProfile, GithubRepo } from '@shared/types'

/**
 * Datos en vivo de GitHub.
 *
 * La API pública permite 60 peticiones por hora sin autenticar, así que la
 * respuesta se cachea en `sessionStorage` y el error 403 se distingue del resto
 * para poder explicarle a la persona qué pasó en lugar de mostrar "error".
 */

const CACHE_TTL_MS = 10 * 60 * 1000
const CACHE_PREFIX = 'portafolio:gh:'

export type GithubErrorKind = 'rate-limit' | 'network' | 'not-found'

interface CacheEntry<T> {
  savedAt: number
  payload: T
}

function readCache<T>(key: string): T | null {
  try {
    const raw = sessionStorage.getItem(CACHE_PREFIX + key)
    if (!raw) return null
    const entry = JSON.parse(raw) as CacheEntry<T>
    if (Date.now() - entry.savedAt > CACHE_TTL_MS) {
      sessionStorage.removeItem(CACHE_PREFIX + key)
      return null
    }
    return entry.payload
  } catch {
    return null
  }
}

function writeCache<T>(key: string, payload: T): void {
  try {
    const entry: CacheEntry<T> = { savedAt: Date.now(), payload }
    sessionStorage.setItem(CACHE_PREFIX + key, JSON.stringify(entry))
  } catch {
    // La cuota puede estar llena: perder el caché no rompe nada.
  }
}

function githubError(kind: GithubErrorKind): Error & { kind: GithubErrorKind } {
  const error = new Error(kind) as Error & { kind: GithubErrorKind }
  error.kind = kind
  return error
}

async function fetchGithub<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(`https://api.github.com${path}`, {
    signal,
    headers: { Accept: 'application/vnd.github+json' },
  })

  // 403 y 429 en la API pública son casi siempre el límite anónimo: merece un
  // mensaje distinto de "algo falló", porque se resuelve esperando.
  if (response.status === 403 || response.status === 429) throw githubError('rate-limit')
  if (response.status === 404) throw githubError('not-found')
  if (!response.ok) throw new Error(`GitHub respondió ${response.status}`)

  return (await response.json()) as T
}

interface State {
  profile: GithubProfile | null
  repos: GithubRepo[]
  loading: boolean
  errorKind: GithubErrorKind | null
}

/**
 * Estado inicial leído del caché.
 *
 * Se resuelve en el inicializador de `useState` y no dentro de un efecto: si el
 * caché está caliente, el primer render ya sale con los datos puestos, sin un
 * parpadeo de "cargando" ni un render extra.
 */
function initialState(username: string, limit: number): State {
  const profile = readCache<GithubProfile>(`profile:${username}`)
  const repos = readCache<GithubRepo[]>(`repos:${username}`)

  if (profile && repos) {
    return { profile, repos: repos.slice(0, limit), loading: false, errorKind: null }
  }
  return { profile: null, repos: [], loading: true, errorKind: null }
}

export interface GithubActivity extends State {
  reload: () => void
}

export function useGithubActivity(username: string, limit = 6): GithubActivity {
  const [state, setState] = useState<State>(() => initialState(username, limit))
  // Cambiar este número fuerza a repetir el efecto sin tocar sus dependencias.
  const [attempt, setAttempt] = useState(0)

  const reload = useCallback(() => {
    try {
      sessionStorage.removeItem(`${CACHE_PREFIX}profile:${username}`)
      sessionStorage.removeItem(`${CACHE_PREFIX}repos:${username}`)
    } catch {
      // Sin caché que borrar, la recarga igual vuelve a pedir a la red.
    }
    setState({ profile: null, repos: [], loading: true, errorKind: null })
    setAttempt((value) => value + 1)
  }, [username])

  useEffect(() => {
    // Con caché válido el estado inicial ya trae los datos: no hay nada que pedir.
    if (
      readCache<GithubProfile>(`profile:${username}`) &&
      readCache<GithubRepo[]>(`repos:${username}`)
    ) {
      return
    }

    // Abortar al desmontar evita actualizar el estado de un componente que ya
    // no está y libera la conexión pendiente.
    const controller = new AbortController()

    Promise.all([
      fetchGithub<GithubProfile>(`/users/${username}`, controller.signal),
      fetchGithub<GithubRepo[]>(
        `/users/${username}/repos?sort=updated&per_page=30`,
        controller.signal,
      ),
    ])
      .then(([profile, repos]) => {
        const visible = repos
          .filter((repo) => !repo.fork && !repo.archived)
          .sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at))

        writeCache(`profile:${username}`, profile)
        writeCache(`repos:${username}`, visible)

        setState({ profile, repos: visible.slice(0, limit), loading: false, errorKind: null })
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return
        const kind = (error as { kind?: GithubErrorKind }).kind ?? 'network'
        setState({ profile: null, repos: [], loading: false, errorKind: kind })
      })

    return () => controller.abort()
  }, [username, limit, attempt])

  return { ...state, reload }
}
