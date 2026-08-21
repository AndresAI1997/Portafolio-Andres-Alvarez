import { z } from 'zod'
import { PROJECT_CATEGORIES } from '../shared/types'

/**
 * Esquemas de validación de la API.
 *
 * Todo lo que entra por la red se valida acá antes de tocar la lógica de
 * negocio; los handlers reciben datos ya tipados y confiables.
 */

export const projectQuerySchema = z.object({
  q: z.string().trim().min(1).max(80).optional(),
  tag: z.string().trim().min(1).max(40).optional(),
  category: z.enum(PROJECT_CATEGORIES).optional(),
  // Los query params llegan siempre como string: normalizamos a booleano.
  featured: z
    .union([z.literal('true'), z.literal('false')])
    .transform((value) => value === 'true')
    .optional(),
})

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'tooShort').max(80, 'tooLong'),
  email: z.string().trim().email('invalidEmail').max(120, 'tooLong'),
  message: z.string().trim().min(10, 'tooShort').max(2000, 'tooLong'),
  // Campo trampa: los bots suelen completar todos los inputs del formulario.
  // Los humanos nunca lo ven, así que si viene con contenido descartamos el envío.
  website: z.string().max(200).optional(),
})

export type ContactInput = z.infer<typeof contactSchema>

/** Convierte los issues de Zod en un mapa campo -> mensaje para la UI. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const result: Record<string, string> = {}
  for (const issue of error.issues) {
    const key = issue.path.join('.') || '_'
    if (!(key in result)) result[key] = issue.message
  }
  return result
}
