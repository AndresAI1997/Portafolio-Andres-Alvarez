import express from 'express'
import type { Express, Request, Response } from 'express'
import cors from 'cors'

import { projects } from '../shared/content/projects'
import { hobbies, profile, skills, techSkills } from '../shared/content/site'
import {
  collectTags,
  computeStats,
  filterProjects,
  findProject,
  sortProjects,
} from '../shared/lib/projectQuery'
import type { ApiSuccess } from '../shared/types'

import { contactSchema, fieldErrors, projectQuerySchema } from './schemas'
import { HttpError, errorHandler, notFoundHandler } from './middleware/errors'
import { rateLimit } from './middleware/rateLimit'
import { MessageStore } from './lib/messageStore'

export interface AppOptions {
  /** Orígenes permitidos por CORS. Vacío = cualquiera (útil sólo en desarrollo). */
  allowedOrigins?: string[]
  messageStore?: MessageStore
}

function ok<T>(data: T): ApiSuccess<T> {
  return { ok: true, data }
}

/**
 * Construye la aplicación Express sin ponerla a escuchar.
 *
 * Separar construcción de arranque es lo que permite testearla con supertest sin
 * ocupar un puerto ni depender del orden de los tests.
 */
export function createApp(options: AppOptions = {}): Express {
  const app = express()
  const messages = options.messageStore ?? new MessageStore()

  app.disable('x-powered-by')
  app.set('trust proxy', 1)
  app.use(express.json({ limit: '16kb' }))
  app.use(
    cors(options.allowedOrigins?.length ? { origin: options.allowedOrigins } : { origin: true }),
  )

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json(ok({ status: 'up', uptime: Math.round(process.uptime()) }))
  })

  app.get('/api/projects', (req: Request, res: Response) => {
    const parsed = projectQuerySchema.safeParse(req.query)
    if (!parsed.success) {
      throw HttpError.badRequest('Parámetros de búsqueda inválidos.', fieldErrors(parsed.error))
    }

    const filtered = sortProjects(filterProjects(projects, parsed.data))
    res.json(ok({ items: filtered, total: filtered.length, tags: collectTags(projects) }))
  })

  app.get('/api/projects/:id', (req: Request, res: Response) => {
    const id = String(req.params.id ?? '')
    const project = findProject(projects, id)
    if (!project) {
      throw HttpError.notFound(`No existe un proyecto con id "${id}".`)
    }
    res.json(ok(project))
  })

  app.get('/api/stats', (_req: Request, res: Response) => {
    res.json(
      ok({
        projects: computeStats(projects),
        techCount: techSkills.length,
        skillAreas: skills.length,
        hobbies: hobbies.length,
      }),
    )
  })

  app.get('/api/profile', (_req: Request, res: Response) => {
    res.json(ok({ profile, skills, hobbies, techSkills }))
  })

  // El endpoint de escritura es el único con límite estricto: es el que un bot
  // intentaría abusar y el único con costo real (envío/almacenamiento).
  app.post(
    '/api/contact',
    rateLimit({ windowMs: 60_000, max: 5 }),
    (req: Request, res: Response) => {
      const parsed = contactSchema.safeParse(req.body)
      if (!parsed.success) {
        throw HttpError.badRequest('Revisá los datos del formulario.', fieldErrors(parsed.error))
      }

      // Honeypot completo: respondemos 202 como si todo hubiese salido bien para
      // no darle al bot ninguna señal de que fue detectado, pero no guardamos nada.
      if (parsed.data.website) {
        res.status(202).json(ok({ received: true }))
        return
      }

      const stored = messages.save({
        name: parsed.data.name,
        email: parsed.data.email,
        message: parsed.data.message,
      })
      res.status(201).json(ok({ id: stored.id, receivedAt: stored.receivedAt }))
    },
  )

  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}
