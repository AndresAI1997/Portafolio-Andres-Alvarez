import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Base relativa: el sitio funciona igual servido desde la raíz de un dominio
  // o desde un subdirectorio (GitHub Pages -> /usuario.github.io/repo/).
  base: './',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@shared': fileURLToPath(new URL('./shared', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    // Durante el desarrollo, /api se redirige al backend Express (npm run dev:all).
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
  build: {
    target: 'es2022',
    sourcemap: true,
    rollupOptions: {
      output: {
        // React cambia mucho menos seguido que el contenido del portafolio:
        // separarlo deja ese chunk cacheado entre despliegues.
        manualChunks(id: string) {
          if (/node_modules[\\/](react|react-dom|react-router|scheduler)/.test(id)) {
            return 'react'
          }
          return undefined
        },
      },
    },
  },
})
