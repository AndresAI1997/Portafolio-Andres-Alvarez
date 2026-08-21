Media assets

Convención de carpetas y nombres
- Ubicación: todas las imágenes, íconos y videos van dentro de `media/`.
- Nombres: usar minúsculas, guiones para separar palabras, y extensión correcta.
  - Ejemplos: `logo-gon.jpg`, `imagen-ghibli.png`, `avatar-andres.webp`.
- Formatos recomendados:
  - Fotografía/ilustración: `webp` (preferido) o `jpg/jpeg` con compresión.
  - Gráficos con transparencia: `png` o `webp`.
  - Íconos pequeños: `svg` cuando sea posible.

Rutas relativas
- Desde HTML parcial cargado en `index.html`, referir como `./media/...` (ya que la resolución es relativa a `index.html`).

Optimización
- Mantener anchos máximos razonables (ej. 1600px desktop, 800px mobile).
- Comprimir antes de subir; preferir `webp` cuando sea viable.

Notas
- Si se cambia un nombre/ubicación, actualizar las rutas en los parciales correspondientes.
- Evitar espacios en nombres de archivo; usar `-` en su lugar.

