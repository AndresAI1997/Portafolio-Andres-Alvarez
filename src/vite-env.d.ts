/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL base de la API. Si está vacía, la app funciona sólo con datos locales. */
  readonly VITE_API_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
