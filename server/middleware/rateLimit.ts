import type { NextFunction, Request, Response } from 'express'

interface Bucket {
  count: number
  resetAt: number
}

export interface RateLimitOptions {
  /** Ventana de tiempo en milisegundos. */
  windowMs: number
  /** Máximo de peticiones permitidas por IP dentro de la ventana. */
  max: number
}

/**
 * Rate limiter de ventana fija, en memoria.
 *
 * Alcanza para un portafolio de una sola instancia. Con varias réplicas habría
 * que mover los contadores a un store compartido (Redis), porque cada proceso
 * tendría su propio mapa y el límite efectivo se multiplicaría.
 */
export function rateLimit({ windowMs, max }: RateLimitOptions) {
  const buckets = new Map<string, Bucket>()

  // Limpieza periódica para que el mapa no crezca sin techo con IPs viejas.
  const sweeper = setInterval(() => {
    const now = Date.now()
    for (const [key, bucket] of buckets) {
      if (bucket.resetAt <= now) buckets.delete(key)
    }
  }, windowMs)
  // No mantener vivo el proceso sólo por este intervalo.
  sweeper.unref?.()

  return function rateLimitMiddleware(req: Request, res: Response, next: NextFunction) {
    const key = req.ip ?? 'unknown'
    const now = Date.now()
    const bucket = buckets.get(key)

    if (!bucket || bucket.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + windowMs })
      res.setHeader('X-RateLimit-Remaining', String(max - 1))
      next()
      return
    }

    bucket.count += 1
    if (bucket.count > max) {
      const retryAfter = Math.ceil((bucket.resetAt - now) / 1000)
      res.setHeader('Retry-After', String(retryAfter))
      res.status(429).json({
        ok: false,
        error: {
          code: 'RATE_LIMITED',
          message: `Demasiadas peticiones. Probá de nuevo en ${retryAfter} segundos.`,
        },
      })
      return
    }

    res.setHeader('X-RateLimit-Remaining', String(max - bucket.count))
    next()
  }
}
