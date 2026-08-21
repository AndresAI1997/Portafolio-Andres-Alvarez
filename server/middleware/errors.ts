import type { NextFunction, Request, Response } from 'express'
import type { ApiFailure } from '../../shared/types'

/** Error con código y status HTTP asociados, para responder de forma uniforme. */
export class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly fields?: Record<string, string>,
  ) {
    super(message)
    this.name = 'HttpError'
  }

  static notFound(message = 'Recurso no encontrado') {
    return new HttpError(404, 'NOT_FOUND', message)
  }

  static badRequest(message: string, fields?: Record<string, string>) {
    return new HttpError(400, 'BAD_REQUEST', message, fields)
  }
}

export function notFoundHandler(_req: Request, res: Response) {
  const body: ApiFailure = {
    ok: false,
    error: { code: 'NOT_FOUND', message: 'La ruta solicitada no existe.' },
  }
  res.status(404).json(body)
}

/**
 * Único punto donde se convierte una excepción en respuesta HTTP.
 *
 * Los errores inesperados se registran completos en el servidor pero al cliente
 * sólo se le devuelve un mensaje genérico: filtrar stack traces hacia afuera es
 * regalar información sobre la infraestructura.
 */
export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  // Express identifica el manejador de errores por su aridad de 4 argumentos,
  // así que `next` tiene que estar declarado aunque no se use.
  _next: NextFunction,
) {
  if (error instanceof HttpError) {
    const body: ApiFailure = {
      ok: false,
      error: {
        code: error.code,
        message: error.message,
        ...(error.fields ? { fields: error.fields } : {}),
      },
    }
    res.status(error.status).json(body)
    return
  }

  console.error('[api] error no controlado:', error)
  const body: ApiFailure = {
    ok: false,
    error: { code: 'INTERNAL_ERROR', message: 'Ocurrió un error interno.' },
  }
  res.status(500).json(body)
}
