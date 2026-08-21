import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, beforeAll, vi } from 'vitest'

// Limpia el DOM entre tests para que no se filtre estado de uno a otro.
afterEach(() => {
  cleanup()
  localStorage.clear()
  sessionStorage.clear()
})

beforeAll(() => {
  // jsdom no implementa estas APIs y varios componentes las usan.
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return []
      }
      readonly root = null
      readonly rootMargin = ''
      readonly thresholds = []
    },
  )

  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  )

  window.scrollTo = vi.fn()
})
