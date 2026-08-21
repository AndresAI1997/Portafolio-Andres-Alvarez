import { createApp } from './app'

/**
 * Punto de arranque del backend. `createApp` queda aparte para poder testear la
 * API sin levantar un puerto real.
 */
const port = Number(process.env.PORT ?? 3001)
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

const app = createApp(allowedOrigins?.length ? { allowedOrigins } : {})

const server = app.listen(port, () => {
  console.log(`[api] escuchando en http://localhost:${port}`)
  console.log(
    '[api] endpoints: /api/health /api/projects /api/projects/:id /api/stats /api/profile /api/contact',
  )
})

// Apagado ordenado: dejar de aceptar conexiones nuevas y terminar las abiertas
// antes de salir, para no cortar respuestas a mitad de camino.
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => {
    console.log(`\n[api] ${signal} recibido, cerrando…`)
    server.close(() => process.exit(0))
  })
}
