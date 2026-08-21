# Portafolio de Andrés Álvarez

Portafolio personal full stack. El frontend es una SPA en **React 19 + TypeScript**
con enrutado, búsqueda, filtros, dos idiomas y datos en vivo de GitHub. El backend
es una **API REST en Express + TypeScript** con validación, rate limiting y tests.

No es un sitio estático con una capa de maquillaje: el contenido es data-driven,
el estado de los filtros vive en la URL y la app funciona igual con o sin backend.

**En vivo:** https://andresai1997.github.io/Portafolio-Andres-Alvarez/

---

## Qué demuestra este repositorio

| Área                                        | Dónde mirarlo                                                                                                                 |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Tipado estricto de punta a punta            | [`shared/types.ts`](shared/types.ts) — un solo contrato para cliente y servidor                                               |
| Lógica de dominio testeada y reutilizada    | [`shared/lib/projectQuery.ts`](shared/lib/projectQuery.ts) — el mismo filtrado corre en el front y en la API                  |
| API REST con validación y errores uniformes | [`server/app.ts`](server/app.ts), [`server/schemas.ts`](server/schemas.ts)                                                    |
| Rate limiting y honeypot antispam           | [`server/middleware/rateLimit.ts`](server/middleware/rateLimit.ts)                                                            |
| Manejo de errores centralizado              | [`server/middleware/errors.ts`](server/middleware/errors.ts)                                                                  |
| Hooks propios                               | [`src/hooks/`](src/hooks/) — datos remotos con caché, debounce, scroll spy, `useSyncExternalStore`                            |
| Degradación elegante                        | [`src/api/client.ts`](src/api/client.ts) — sin backend, cae al catálogo local                                                 |
| Internacionalización ES/EN                  | [`shared/content/ui.ts`](shared/content/ui.ts) — el diccionario español define el tipo, así una clave sin traducir no compila |
| Accesibilidad                               | foco visible, `aria-current`, resumen de errores enlazado, `prefers-reduced-motion`                                           |
| Tests                                       | 53 tests: dominio, API con supertest, componentes con Testing Library                                                         |
| CI/CD                                       | [`.github/workflows/`](.github/workflows/) — tipos, lint, formato, tests y despliegue                                         |

---

## Puesta en marcha

Requiere **Node.js 20 o superior**.

```bash
npm install       # sólo la primera vez

npm run dev       # frontend en http://localhost:5173
npm run dev:api   # backend en  http://localhost:3001
npm run dev:all   # ambos a la vez
```

Para que el frontend use la API, copiá `.env.example` a `.env`:

```bash
cp .env.example .env
```

Sin esa variable la app arranca igual: usa el catálogo local y el formulario de
contacto avisa que no hay servidor disponible.

### Comandos

| Comando                 | Qué hace                                             |
| ----------------------- | ---------------------------------------------------- |
| `npm run dev`           | Servidor de desarrollo de Vite                       |
| `npm run dev:api`       | API Express con recarga en caliente                  |
| `npm run dev:all`       | Frontend y backend en paralelo                       |
| `npm run build`         | Build de producción en `dist/`                       |
| `npm run preview`       | Sirve el build para revisarlo                        |
| `npm start`             | Levanta sólo la API                                  |
| `npm run typecheck`     | `tsc` sobre los tres proyectos                       |
| `npm run lint`          | ESLint                                               |
| `npm run format`        | Prettier                                             |
| `npm test`              | Todos los tests                                      |
| `npm run test:coverage` | Tests con reporte de cobertura                       |
| `npm run verify`        | Tipos + lint + tests + build (lo mismo que corre CI) |

---

## Arquitectura

```
├─ shared/              Código que usan cliente y servidor
│  ├─ types.ts             Contrato de la API y modelo de dominio
│  ├─ content/             Contenido del sitio (proyectos, perfil, textos ES/EN)
│  └─ lib/projectQuery.ts  Búsqueda, filtros, orden y estadísticas
│
├─ server/              API REST (Express + TypeScript)
│  ├─ app.ts               Construcción de la app (sin escuchar: testeable)
│  ├─ index.ts             Arranque y apagado ordenado
│  ├─ schemas.ts           Validación con Zod
│  ├─ middleware/          Rate limiting y manejo de errores
│  └─ lib/                 Almacén de mensajes
│
├─ src/                 SPA (React + TypeScript)
│  ├─ api/client.ts        Cliente tipado con fallback a datos locales
│  ├─ context/             Tema e idioma (contexto y proveedor separados)
│  ├─ hooks/               Hooks propios
│  ├─ components/          UI por sección
│  ├─ pages/               Rutas (portada, detalle, 404)
│  └─ styles/              Tokens, base, componentes, layout, secciones
│
└─ legacy/              El HTML y CSS del sitio estático original, como referencia
                       histórica (sus imágenes quedan fuera del repo: pesaban
                       90 MB y siguen en el historial, commit 6e8ab2f)
```

### Tres decisiones que vale la pena explicar

**La lógica de filtrado vive en `shared/`, no duplicada.**
La API resuelve `/api/projects?q=...&cat=...` con `filterProjects`, y el cliente
usa exactamente la misma función cuando no hay backend. Dos implementaciones
paralelas se desincronizan; una sola no puede.

**El estado de los filtros vive en la URL.**
`?q=react&cat=web` hace que una búsqueda sea compartible, que el botón "atrás"
funcione como se espera y que recargar no pierda el filtro. El input tiene
debounce de 250 ms para no re-renderizar la grilla en cada tecla.

**Se usa `HashRouter` a propósito.**
GitHub Pages sirve archivos estáticos: al recargar `/proyectos/kiosko-digital`
buscaría ese archivo y devolvería 404. Con el hash, el enrutado queda del lado
del cliente y toda URL es compartible y recargable.

---

## API

Todas las respuestas usan el mismo envoltorio: `{ ok: true, data }` o
`{ ok: false, error: { code, message, fields? } }`.

| Método | Ruta                | Descripción                                          |
| ------ | ------------------- | ---------------------------------------------------- |
| `GET`  | `/api/health`       | Estado del servicio                                  |
| `GET`  | `/api/projects`     | Listado. Acepta `q`, `tag`, `category`, `featured`   |
| `GET`  | `/api/projects/:id` | Un proyecto, o 404                                   |
| `GET`  | `/api/stats`        | Totales por categoría, tecnología y año              |
| `GET`  | `/api/profile`      | Perfil, habilidades e intereses                      |
| `POST` | `/api/contact`      | Formulario. Validado, con rate limit de 5/min por IP |

```bash
curl "http://localhost:3001/api/projects?category=java"
curl -X POST http://localhost:3001/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Ana","email":"ana@example.com","message":"Hola, quiero contactarte."}'
```

---

## Editar el contenido

Todo el contenido está en `shared/content/`, tipado. Si falta una traducción o un
campo obligatorio, TypeScript avisa antes de que llegue a producción.

- **Agregar un proyecto:** copiá un objeto de `shared/content/projects.ts` y editalo.
- **Perfil, stack y niveles:** `shared/content/site.ts`.
- **Textos de interfaz:** `shared/content/ui.ts`.
- **Imágenes:** ponelas en `public/media/` y referencialas como `media/nombre.png`.
- **Colores y tipografía:** las variables de `src/styles/tokens.css`.

---

## Despliegue

Cada push a `main` dispara [`deploy.yml`](.github/workflows/deploy.yml): corre los
tests, hace el build y publica `dist/` en GitHub Pages. Hay que habilitar Pages en
_Settings → Pages → Source: GitHub Actions_.

`vite.config.ts` usa `base: './'`, así que el mismo build funciona servido desde la
raíz de un dominio o desde un subdirectorio.

La API no se despliega en Pages, que sólo sirve estáticos. Para publicarla
(Railway, Render, Fly.io) alcanza con `npm start` y apuntar `VITE_API_URL` al
dominio resultante antes del build.

---

## Stack

React 19 · TypeScript · Vite · React Router · Express · Zod · Vitest ·
Testing Library · supertest · ESLint · Prettier · GitHub Actions
