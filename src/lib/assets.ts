/**
 * Resuelve rutas de `public/` contra la base del sitio.
 *
 * Vite compila con `base: './'` para que el mismo build funcione servido desde
 * la raíz de un dominio o desde un subdirectorio de GitHub Pages. Concatenar
 * a mano rompe uno de los dos casos, así que todo asset pasa por acá.
 */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL || '/'
  const clean = path.replace(/^\/+/, '')
  return `${base.endsWith('/') ? base : `${base}/`}${clean}`
}
