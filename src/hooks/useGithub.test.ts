import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'

import { useGithubActivity } from './useGithub'

const profile = {
  login: 'test',
  name: 'Test',
  avatar_url: 'https://example.com/a.png',
  html_url: 'https://github.com/test',
  public_repos: 3,
  followers: 1,
  bio: null,
}

function repo(overrides: Record<string, unknown> = {}) {
  return {
    id: 1,
    name: 'repo-1',
    description: 'demo',
    html_url: 'https://github.com/test/repo-1',
    language: 'TypeScript',
    stargazers_count: 2,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
    fork: false,
    archived: false,
    ...overrides,
  }
}

function mockFetch(handler: (url: string) => Response | Promise<Response>) {
  const fetchMock = vi.fn((input: RequestInfo | URL) => Promise.resolve(handler(String(input))))
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

describe('useGithubActivity', () => {
  beforeEach(() => {
    sessionStorage.clear()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('carga perfil y repositorios', async () => {
    mockFetch((url) => (url.includes('/repos') ? jsonResponse([repo()]) : jsonResponse(profile)))

    const { result } = renderHook(() => useGithubActivity('test'))

    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.profile?.login).toBe('test')
    expect(result.current.repos).toHaveLength(1)
    expect(result.current.errorKind).toBeNull()
  })

  it('descarta forks y repositorios archivados', async () => {
    mockFetch((url) =>
      url.includes('/repos')
        ? jsonResponse([
            repo({ id: 1, name: 'propio' }),
            repo({ id: 2, name: 'fork', fork: true }),
            repo({ id: 3, name: 'viejo', archived: true }),
          ])
        : jsonResponse(profile),
    )

    const { result } = renderHook(() => useGithubActivity('test'))

    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.repos.map((r) => r.name)).toEqual(['propio'])
  })

  it('ordena por fecha de actualización descendente', async () => {
    mockFetch((url) =>
      url.includes('/repos')
        ? jsonResponse([
            repo({ id: 1, name: 'viejo', updated_at: '2025-01-01T00:00:00Z' }),
            repo({ id: 2, name: 'nuevo', updated_at: '2026-06-01T00:00:00Z' }),
          ])
        : jsonResponse(profile),
    )

    const { result } = renderHook(() => useGithubActivity('test'))

    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.repos.map((r) => r.name)).toEqual(['nuevo', 'viejo'])
  })

  it('distingue el límite de peticiones del resto de los errores', async () => {
    mockFetch(() => jsonResponse({ message: 'rate limit' }, 403))

    const { result } = renderHook(() => useGithubActivity('test'))

    await waitFor(() => expect(result.current.loading).toBe(false))
    // Un 403 de GitHub casi siempre es el límite anónimo, y merece un mensaje
    // distinto de "algo falló": se soluciona esperando, no reintentando.
    expect(result.current.errorKind).toBe('rate-limit')
  })

  it('reporta un error de red genérico', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')))

    const { result } = renderHook(() => useGithubActivity('test'))

    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.errorKind).toBe('network')
  })

  it('reutiliza el caché de sesión en vez de volver a pedir', async () => {
    const fetchMock = mockFetch((url) =>
      url.includes('/repos') ? jsonResponse([repo()]) : jsonResponse(profile),
    )

    const first = renderHook(() => useGithubActivity('test'))
    await waitFor(() => expect(first.result.current.loading).toBe(false))
    const callsAfterFirst = fetchMock.mock.calls.length

    const second = renderHook(() => useGithubActivity('test'))
    await waitFor(() => expect(second.result.current.loading).toBe(false))

    expect(fetchMock.mock.calls.length).toBe(callsAfterFirst)
    expect(second.result.current.repos).toHaveLength(1)
  })
})
