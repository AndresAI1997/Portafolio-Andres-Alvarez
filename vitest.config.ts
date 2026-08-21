import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

const alias = {
  '@': fileURLToPath(new URL('./src', import.meta.url)),
  '@shared': fileURLToPath(new URL('./shared', import.meta.url)),
}

/**
 * Dos suites con necesidades distintas conviven como proyectos separados: el
 * front necesita DOM y los helpers de Testing Library, el back corre sobre Node
 * puro. Mezclarlos obligaba a cargar un setup de navegador en tests que no
 * tienen navegador.
 */
export default defineConfig({
  resolve: { alias },
  test: {
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}', 'server/**/*.ts', 'shared/**/*.ts'],
      exclude: ['**/*.test.*', 'src/test/**', 'src/main.tsx', 'src/vite-env.d.ts'],
    },
    projects: [
      {
        plugins: [react()],
        resolve: { alias },
        test: {
          name: 'web',
          globals: true,
          environment: 'jsdom',
          setupFiles: ['./src/test/setup.ts'],
          include: ['src/**/*.test.{ts,tsx}'],
        },
      },
      {
        resolve: { alias },
        test: {
          name: 'api',
          globals: true,
          environment: 'node',
          include: ['server/**/*.test.ts', 'shared/**/*.test.ts'],
        },
      },
    ],
  },
})
