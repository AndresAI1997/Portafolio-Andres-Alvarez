import { describe, expect, it } from 'vitest'
import userEvent from '@testing-library/user-event'

import { Projects } from './Projects'
import { projects } from '@shared/content/projects'
import { renderWithProviders, screen, waitFor, within } from '@/test/render'

describe('<Projects />', () => {
  it('lista todos los proyectos al entrar sin filtros', async () => {
    renderWithProviders(<Projects />)

    const cards = await screen.findAllByRole('article')
    expect(cards.length).toBeGreaterThan(5)
    expect(screen.getByRole('status')).toHaveTextContent(`${cards.length} proyectos`)
  })

  it('filtra al escribir en el buscador', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Projects />)

    await user.type(screen.getByRole('searchbox', { name: /buscar proyecto/i }), 'farmacia')

    // El input tiene debounce de 250 ms: hay que esperar a que el filtro corra.
    await waitFor(() => {
      expect(screen.getAllByRole('article')).toHaveLength(1)
    })
    expect(screen.getByText(/Sistema de Farmacia/i)).toBeInTheDocument()
  })

  it('encuentra resultados aunque se escriba sin tildes', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Projects />)

    await user.type(screen.getByRole('searchbox', { name: /buscar proyecto/i }), 'analisis')

    await waitFor(() => {
      expect(screen.getByText(/Análisis de Alquiler de Bicicletas/i)).toBeInTheDocument()
    })
  })

  it('filtra por categoría y marca el chip como presionado', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Projects />)

    const grupo = screen.getByRole('group', { name: /filtrar por categoría/i })
    await user.click(within(grupo).getByRole('button', { name: 'Java' }))

    await waitFor(() => {
      expect(within(grupo).getByRole('button', { name: 'Java' })).toHaveAttribute(
        'aria-pressed',
        'true',
      )
    })
    const cards = screen.getAllByRole('article')
    expect(cards.length).toBe(3)
  })

  it('muestra el estado vacío cuando nada coincide', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Projects />)

    await user.type(screen.getByRole('searchbox', { name: /buscar proyecto/i }), 'cobol')

    await waitFor(() => {
      expect(screen.getByText(/no hay proyectos que coincidan/i)).toBeInTheDocument()
    })
    expect(screen.queryAllByRole('article')).toHaveLength(0)
  })

  it('el botón de limpiar devuelve la lista completa', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Projects />)

    const total = screen.getAllByRole('article').length
    await user.type(screen.getByRole('searchbox', { name: /buscar proyecto/i }), 'cobol')
    await waitFor(() => expect(screen.queryAllByRole('article')).toHaveLength(0))

    await user.click(screen.getAllByRole('button', { name: /limpiar filtros/i })[0]!)

    await waitFor(() => {
      expect(screen.getAllByRole('article')).toHaveLength(total)
    })
  })

  it('lee el filtro inicial desde la URL', async () => {
    renderWithProviders(<Projects />, { route: '/?cat=data' })

    const grupo = screen.getByRole('group', { name: /filtrar por categoría/i })
    expect(within(grupo).getByRole('button', { name: 'Datos' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    // El conteo sale del catálogo y no de un número fijo: lo que este test
    // verifica es que el filtro se lee de la URL, no cuántos proyectos hay en
    // cada categoría. Con un 3 escrito a mano, recategorizar un proyecto rompía
    // un test que no tiene nada que ver con eso.
    const enDatos = projects.filter((proyecto) => proyecto.category === 'data').length
    expect(screen.getAllByRole('article')).toHaveLength(enDatos)
  })

  it('traduce la sección al cambiar de idioma', () => {
    renderWithProviders(<Projects />, { locale: 'en' })

    expect(screen.getByRole('heading', { name: /projects/i })).toBeInTheDocument()
    expect(screen.getByRole('searchbox', { name: /search projects/i })).toBeInTheDocument()
  })
})
