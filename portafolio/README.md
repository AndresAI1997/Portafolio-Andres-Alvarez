# Portafolio de Andrés Álvarez

Sitio estático (HTML, CSS y JS) con secciones cargadas como parciales vía `fetch`.

## Estructura

- `index.html` – página principal
- `main.js` – carga los parciales y configura el dropdown de Contacto
- `style.css` – archivo agregador que importa los CSS por sección
- `style.*.css` – estilos separados por ámbito:
  - `style.base.css`, `style.components.css`, `style.header.css`, `style.hero.css`,
    `style.about.css`, `style.projects.css`, `style.hobbies.css`, `style.skills.css`,
    `style.footer.css`, `style.responsive.css`
- `partials/` – HTML parciales: `header.html`, `sobre-mi.html`, `proyectos.html`,
  `hobbies.html`, `habilidades.html`, `footer.html`
- `media/` – imágenes y assets (logo, ilustraciones y fondos)

## Requisitos y notas

- Los parciales se cargan con `fetch`, por lo que:
  - Con `file://` el navegador puede bloquear la lectura; usa un servidor local.
  - En GitHub Pages funciona sin cambios (mismo origen).
- Los nombres de archivo pueden contener espacios o `ñ`. Si hospedador/CDN tuviera
  problemas, renombrar con guiones y sin acentos y actualizar rutas.

## Desarrollo local

Opción 1 (VS Code):
- Instalar extensión “Live Server”.
- Abrir la carpeta del proyecto y ejecutar Live Server sobre `index.html`.

Opción 2 (Python):
- `python -m http.server 5500` y abrir `http://localhost:5500/`.

## Despliegue en GitHub Pages

1) Crear un repositorio y subir todo el contenido manteniendo la estructura.
2) En el repositorio: Settings → Pages → Build and deployment
   - Source: “Deploy from a branch”
   - Branch: `main` (o el que uses), carpeta `/root`.
3) Guardar y abrir la URL del sitio:
   - `https://<tu-usuario>.github.io/<nombre-del-repo>/`

No necesitas ningún ejecutable ni build. Los CSS permanecen separados e importados
desde `style.css` con `@import`.

## Personalización rápida

- Cambiar textos e imágenes dentro de `partials/` y `media/`.
- Ajustar colores/tipografías en `style.base.css`.
- Layouts por sección en los correspondientes `style.*.css`.

## Ruta local (referencia)

`c:\Users\andre\Dropbox\Mi PC (andres-note)\Desktop\cosas de prog\portafolio`

