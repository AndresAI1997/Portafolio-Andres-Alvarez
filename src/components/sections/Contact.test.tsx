import { beforeEach, describe, expect, it, vi } from 'vitest'
import userEvent from '@testing-library/user-event'

import { Contact } from './Contact'
import { renderWithProviders, screen, waitFor, within } from '@/test/render'
import { ApiError, api, hasBackend } from '@/api/client'

// Se reemplaza sólo la capa de red: la validación y el render son lo que se
// quiere probar, y no debe depender de que haya un servidor levantado.
vi.mock('@/api/client', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/api/client')>()
  return {
    ...actual,
    hasBackend: vi.fn(() => true),
    api: { ...actual.api, sendContact: vi.fn() },
  }
})

const sendContact = vi.mocked(api.sendContact)

describe('<Contact />', () => {
  beforeEach(() => {
    vi.mocked(hasBackend).mockReturnValue(true)
    sendContact.mockReset()
  })

  it('no envía nada si los campos están vacíos', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Contact />)

    await user.click(screen.getByRole('button', { name: /enviar mensaje/i }))

    expect(sendContact).not.toHaveBeenCalled()
    await waitFor(() => {
      expect(screen.getAllByText(/este campo es obligatorio/i).length).toBeGreaterThan(0)
    })
  })

  it('marca el email inválido y lo asocia al campo con aria-describedby', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Contact />)

    const email = screen.getByLabelText(/email/i)
    await user.type(email, 'no-es-un-email')
    await user.tab()

    await waitFor(() => {
      expect(screen.getByText(/escribí un email válido/i)).toBeInTheDocument()
    })
    expect(email).toHaveAttribute('aria-invalid', 'true')
    expect(email).toHaveAttribute('aria-describedby', 'error-email')
  })

  it('muestra un resumen enlazado cuando falla más de un campo', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Contact />)

    await user.click(screen.getByRole('button', { name: /enviar mensaje/i }))

    const resumen = await screen.findByRole('alert')
    expect(resumen).toHaveTextContent(/revisá estos campos/i)
    // Cada error del resumen enlaza a su campo, para llegar con un solo clic.
    expect(within(resumen).getAllByRole('link')).toHaveLength(3)
  })

  it('envía el formulario y confirma el resultado', async () => {
    const user = userEvent.setup()
    sendContact.mockResolvedValue({ id: 'msg_1' })
    renderWithProviders(<Contact />)

    await user.type(screen.getByLabelText(/nombre/i), 'Ana Pérez')
    await user.type(screen.getByLabelText(/email/i), 'ana@example.com')
    await user.type(
      screen.getByLabelText(/mensaje/i),
      'Hola, quiero contactarte por una posición de desarrollo.',
    )
    await user.click(screen.getByRole('button', { name: /enviar mensaje/i }))

    await waitFor(() => {
      expect(screen.getByText(/mensaje enviado/i)).toBeInTheDocument()
    })
    expect(sendContact).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'Ana Pérez', email: 'ana@example.com' }),
    )
  })

  it('avisa cuando no hay servidor en lugar de fingir que envió', async () => {
    const user = userEvent.setup()
    sendContact.mockRejectedValue(new ApiError('NO_BACKEND', 'sin backend'))
    renderWithProviders(<Contact />)

    await user.type(screen.getByLabelText(/nombre/i), 'Ana')
    await user.type(screen.getByLabelText(/email/i), 'ana@example.com')
    await user.type(screen.getByLabelText(/mensaje/i), 'Un mensaje suficientemente largo.')
    await user.click(screen.getByRole('button', { name: /enviar mensaje/i }))

    await waitFor(() => {
      expect(screen.getByText(/servidor de contacto no está disponible/i)).toBeInTheDocument()
    })
    expect(screen.queryByText(/mensaje enviado/i)).not.toBeInTheDocument()
  })
})
