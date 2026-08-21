import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

/**
 * Configuración plana de ESLint.
 *
 * Se divide en cuatro bloques porque el código corre en entornos distintos:
 * navegador (src), Node (server, configs, scripts) y ambos (shared). Aplicar
 * los globals del navegador al backend haría que `document` pase desapercibido.
 */
export default tseslint.config(
  { ignores: ['dist', 'legacy', 'DOCS', 'node_modules', 'coverage'] },

  js.configs.recommended,
  ...tseslint.configs.recommended,

  {
    name: 'frontend',
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      '@typescript-eslint/no-unused-vars': [
        'error',
        // Un argumento que empieza con guion bajo declara explícitamente que no
        // se usa (aridad requerida por una firma, por ejemplo).
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },

  {
    name: 'backend',
    files: ['server/**/*.ts', 'shared/**/*.ts', '*.config.ts'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.node,
    },
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },

  {
    name: 'scripts',
    // Utilidades que se corren a mano con `node`: no pasan por Vite ni por tsc,
    // pero sí por el lint, así que necesitan los globals de Node.
    files: ['scripts/**/*.mjs'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.node,
    },
  },

  {
    name: 'tests',
    files: ['**/*.test.{ts,tsx}', 'src/test/**/*.{ts,tsx}'],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      // Los tests a veces necesitan afirmar tipos para simular datos inválidos.
      '@typescript-eslint/no-explicit-any': 'off',
      // Fast Refresh no aplica a helpers de test: no se editan en caliente.
      'react-refresh/only-export-components': 'off',
    },
    plugins: { 'react-refresh': reactRefresh },
  },
)
