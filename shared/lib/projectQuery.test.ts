import { describe, expect, it } from 'vitest'

import {
  collectTags,
  computeStats,
  filterProjects,
  findProject,
  normalize,
  sortProjects,
  translate,
} from './projectQuery'
import type { Project } from '../types'

/** Proyecto mínimo de prueba: los tests no dependen del contenido real. */
function makeProject(overrides: Partial<Project> = {}): Project {
  return {
    id: 'demo',
    category: 'web',
    year: 2024,
    featured: false,
    image: 'media/demo.png',
    tags: ['React'],
    title: { es: 'Título', en: 'Title' },
    summary: { es: 'Resumen', en: 'Summary' },
    description: { es: ['Uno'], en: ['One'] },
    highlights: { es: ['Alto'], en: ['High'] },
    links: [],
    ...overrides,
  }
}

describe('normalize', () => {
  it('quita tildes y pasa a minúsculas', () => {
    expect(normalize('Análisis Exploratorio')).toBe('analisis exploratorio')
  })

  it('recorta los espacios de los extremos', () => {
    expect(normalize('  Java  ')).toBe('java')
  })

  it('deja pasar texto que ya está normalizado', () => {
    expect(normalize('react')).toBe('react')
  })
})

describe('filterProjects', () => {
  const projects = [
    makeProject({ id: 'a', category: 'java', tags: ['Java', 'POO'], featured: true, year: 2023 }),
    makeProject({ id: 'b', category: 'data', tags: ['Python'], year: 2025 }),
    makeProject({
      id: 'c',
      category: 'web',
      tags: ['React'],
      year: 2024,
      title: { es: 'Análisis de datos', en: 'Data analysis' },
    }),
  ]

  it('sin criterios devuelve todo', () => {
    expect(filterProjects(projects)).toHaveLength(3)
  })

  it('filtra por categoría', () => {
    expect(filterProjects(projects, { category: 'java' }).map((p) => p.id)).toEqual(['a'])
  })

  it('filtra por tag sin distinguir mayúsculas', () => {
    expect(filterProjects(projects, { tag: 'java' }).map((p) => p.id)).toEqual(['a'])
  })

  it('filtra por destacados', () => {
    expect(filterProjects(projects, { featured: true }).map((p) => p.id)).toEqual(['a'])
    expect(filterProjects(projects, { featured: false }).map((p) => p.id)).toEqual(['b', 'c'])
  })

  it('busca ignorando tildes', () => {
    expect(filterProjects(projects, { q: 'analisis' }).map((p) => p.id)).toEqual(['c'])
  })

  it('busca también en el idioma no activo', () => {
    // Alguien que busca en inglés debe encontrar el proyecto aunque la interfaz
    // esté en español.
    expect(filterProjects(projects, { q: 'Data analysis' }).map((p) => p.id)).toEqual(['c'])
  })

  it('combina criterios con AND', () => {
    expect(filterProjects(projects, { category: 'java', tag: 'Python' })).toHaveLength(0)
  })

  it('devuelve vacío cuando nada coincide', () => {
    expect(filterProjects(projects, { q: 'cobol' })).toHaveLength(0)
  })
})

describe('sortProjects', () => {
  it('pone los destacados primero y después ordena por año descendente', () => {
    const projects = [
      makeProject({ id: 'viejo', year: 2020 }),
      makeProject({ id: 'nuevo', year: 2025 }),
      makeProject({ id: 'destacado-viejo', year: 2019, featured: true }),
    ]

    expect(sortProjects(projects).map((p) => p.id)).toEqual(['destacado-viejo', 'nuevo', 'viejo'])
  })

  it('no muta el array recibido', () => {
    const projects = [makeProject({ id: 'a' }), makeProject({ id: 'b', featured: true })]
    const original = [...projects]
    sortProjects(projects)
    expect(projects).toEqual(original)
  })
})

describe('collectTags', () => {
  it('ordena por frecuencia y desempata alfabéticamente', () => {
    const projects = [
      makeProject({ tags: ['Java', 'SQL'] }),
      makeProject({ tags: ['Java'] }),
      makeProject({ tags: ['React'] }),
    ]

    expect(collectTags(projects)).toEqual(['Java', 'React', 'SQL'])
  })
})

describe('computeStats', () => {
  it('los totales por categoría suman el total general', () => {
    const projects = [
      makeProject({ category: 'java' }),
      makeProject({ category: 'java' }),
      makeProject({ category: 'data' }),
    ]
    const stats = computeStats(projects)

    expect(stats.total).toBe(3)
    expect(stats.byCategory.java).toBe(2)
    expect(stats.byCategory.data).toBe(1)
    expect(stats.byCategory.web).toBe(0)
    expect(Object.values(stats.byCategory).reduce((a, b) => a + b, 0)).toBe(stats.total)
  })

  it('agrupa por año de más nuevo a más viejo', () => {
    const stats = computeStats([makeProject({ year: 2020 }), makeProject({ year: 2025 })])
    expect(stats.byYear.map((entry) => entry.year)).toEqual([2025, 2020])
  })
})

describe('findProject', () => {
  it('encuentra por id', () => {
    const projects = [makeProject({ id: 'uno' }), makeProject({ id: 'dos' })]
    expect(findProject(projects, 'dos')?.id).toBe('dos')
  })

  it('devuelve undefined si no existe', () => {
    expect(findProject([makeProject()], 'inexistente')).toBeUndefined()
  })
})

describe('translate', () => {
  it('devuelve el idioma pedido', () => {
    expect(translate({ es: 'hola', en: 'hi' }, 'en')).toBe('hi')
  })

  it('cae al español si falta la traducción', () => {
    const partial = { es: 'hola' } as unknown as Record<'es' | 'en', string>
    expect(translate(partial, 'en')).toBe('hola')
  })
})
