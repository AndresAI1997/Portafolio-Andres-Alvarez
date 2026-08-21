// @vitest-environment node
import { beforeEach, describe, expect, it } from 'vitest'
import request from 'supertest'
import type { Express } from 'express'

import { createApp } from '../app'
import { MessageStore } from '../lib/messageStore'

describe('API del portafolio', () => {
  let app: Express
  let store: MessageStore

  beforeEach(() => {
    store = new MessageStore()
    app = createApp({ messageStore: store })
  })

  describe('GET /api/health', () => {
    it('responde que el servicio está arriba', async () => {
      const res = await request(app).get('/api/health').expect(200)
      expect(res.body).toMatchObject({ ok: true, data: { status: 'up' } })
    })
  })

  describe('GET /api/projects', () => {
    it('devuelve todos los proyectos con los tags disponibles', async () => {
      const res = await request(app).get('/api/projects').expect(200)

      expect(res.body.ok).toBe(true)
      expect(res.body.data.items.length).toBeGreaterThan(0)
      expect(res.body.data.total).toBe(res.body.data.items.length)
      expect(res.body.data.tags).toContain('Java')
    })

    it('ordena los destacados primero', async () => {
      const res = await request(app).get('/api/projects').expect(200)
      const featuredFlags: boolean[] = res.body.data.items.map(
        (p: { featured: boolean }) => p.featured,
      )
      const lastFeatured = featuredFlags.lastIndexOf(true)
      const firstNotFeatured = featuredFlags.indexOf(false)

      if (lastFeatured !== -1 && firstNotFeatured !== -1) {
        expect(lastFeatured).toBeLessThan(firstNotFeatured)
      }
    })

    it('filtra por categoría', async () => {
      const res = await request(app).get('/api/projects?category=java').expect(200)

      expect(res.body.data.items.length).toBeGreaterThan(0)
      for (const project of res.body.data.items) {
        expect(project.category).toBe('java')
      }
    })

    it('busca ignorando tildes y mayúsculas', async () => {
      const conTilde = await request(app).get('/api/projects?q=an%C3%A1lisis').expect(200)
      const sinTilde = await request(app).get('/api/projects?q=analisis').expect(200)

      expect(sinTilde.body.data.total).toBeGreaterThan(0)
      expect(sinTilde.body.data.total).toBe(conTilde.body.data.total)
    })

    it('rechaza una categoría desconocida con 400 y detalle por campo', async () => {
      const res = await request(app).get('/api/projects?category=cobol').expect(400)

      expect(res.body.ok).toBe(false)
      expect(res.body.error.code).toBe('BAD_REQUEST')
      expect(res.body.error.fields).toHaveProperty('category')
    })
  })

  describe('GET /api/projects/:id', () => {
    it('devuelve el proyecto pedido', async () => {
      const res = await request(app).get('/api/projects/kiosko-digital').expect(200)
      expect(res.body.data.id).toBe('kiosko-digital')
      expect(res.body.data.title.es).toBeTruthy()
      expect(res.body.data.title.en).toBeTruthy()
    })

    it('devuelve 404 cuando no existe', async () => {
      const res = await request(app).get('/api/projects/no-existe').expect(404)
      expect(res.body.error.code).toBe('NOT_FOUND')
    })
  })

  describe('GET /api/stats', () => {
    it('agrega totales por categoría, tag y año', async () => {
      const res = await request(app).get('/api/stats').expect(200)
      const { projects } = res.body.data

      const sumByCategory = Object.values(projects.byCategory as Record<string, number>).reduce(
        (acc, n) => acc + n,
        0,
      )
      expect(sumByCategory).toBe(projects.total)
      expect(projects.byTag[0].count).toBeGreaterThanOrEqual(projects.byTag.at(-1).count)
    })
  })

  describe('POST /api/contact', () => {
    const validMessage = {
      name: 'Ana Pérez',
      email: 'ana@example.com',
      message: 'Hola, me gustaría contactarte por una posición de desarrollo.',
    }

    it('guarda un mensaje válido', async () => {
      const res = await request(app).post('/api/contact').send(validMessage).expect(201)

      expect(res.body.ok).toBe(true)
      expect(res.body.data.id).toMatch(/^msg_/)
      expect(store.size).toBe(1)
    })

    it('devuelve errores por campo cuando los datos son inválidos', async () => {
      const res = await request(app)
        .post('/api/contact')
        .send({ name: 'A', email: 'no-es-email', message: 'corto' })
        .expect(400)

      expect(res.body.error.fields).toMatchObject({
        name: 'tooShort',
        email: 'invalidEmail',
        message: 'tooShort',
      })
      expect(store.size).toBe(0)
    })

    it('descarta silenciosamente los envíos que caen en el honeypot', async () => {
      await request(app)
        .post('/api/contact')
        .send({ ...validMessage, website: 'http://spam.example' })
        .expect(202)

      expect(store.size).toBe(0)
    })

    it('corta con 429 al superar el límite de la ventana', async () => {
      for (let i = 0; i < 5; i++) {
        await request(app).post('/api/contact').send(validMessage).expect(201)
      }

      const res = await request(app).post('/api/contact').send(validMessage).expect(429)
      expect(res.body.error.code).toBe('RATE_LIMITED')
      expect(res.headers['retry-after']).toBeDefined()
      // El sexto mensaje no debe haberse guardado.
      expect(store.size).toBe(5)
    })
  })

  describe('rutas desconocidas', () => {
    it('responde 404 con el envoltorio de error estándar', async () => {
      const res = await request(app).get('/api/no-existe').expect(404)
      expect(res.body).toMatchObject({ ok: false, error: { code: 'NOT_FOUND' } })
    })
  })
})
