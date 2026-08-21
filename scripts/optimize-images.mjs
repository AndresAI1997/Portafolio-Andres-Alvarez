#!/usr/bin/env node
/**
 * Convierte las imágenes de `public/media/` a WebP redimensionado.
 *
 * Las originales pesaban entre 2 y 3 MB cada una: cargar la portada bajaba unos
 * 20 MB, que en una conexión móvil son decenas de segundos de espera. Ninguna
 * se muestra a más de 1200 px de ancho, así que servirlas en su tamaño real era
 * pagar banda por píxeles que el navegador tira.
 *
 * Uso:
 *   node scripts/optimize-images.mjs            # convierte y borra los originales
 *   node scripts/optimize-images.mjs --keep     # conserva los originales
 *   node scripts/optimize-images.mjs --dry-run  # sólo informa qué haría
 */
import { readdir, stat, unlink } from 'node:fs/promises'
import { extname, join, parse } from 'node:path'
import sharp from 'sharp'

const MEDIA_DIR = 'public/media'
const MAX_WIDTH = 1200
const QUALITY = 80
const SOURCE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg'])

const args = new Set(process.argv.slice(2))
const dryRun = args.has('--dry-run')
const keepOriginals = args.has('--keep')

function formatBytes(bytes) {
  if (bytes > 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  return `${Math.round(bytes / 1024)} KB`
}

const entries = await readdir(MEDIA_DIR)
const sources = entries.filter((name) => SOURCE_EXTENSIONS.has(extname(name).toLowerCase()))

if (sources.length === 0) {
  console.log('No hay imágenes para convertir.')
  process.exit(0)
}

let totalBefore = 0
let totalAfter = 0

for (const name of sources) {
  const inputPath = join(MEDIA_DIR, name)
  const outputPath = join(MEDIA_DIR, `${parse(name).name}.webp`)

  const before = (await stat(inputPath)).size
  totalBefore += before

  if (dryRun) {
    console.log(`  ${name} → ${parse(name).name}.webp  (${formatBytes(before)})`)
    continue
  }

  await sharp(inputPath)
    // `withoutEnlargement` evita reescalar hacia arriba una imagen ya chica,
    // que sólo agregaría peso sin agregar detalle.
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(outputPath)

  const after = (await stat(outputPath)).size
  totalAfter += after

  const saved = Math.round((1 - after / before) * 100)
  console.log(
    `  ${name.padEnd(28)} ${formatBytes(before).padStart(8)} → ${formatBytes(after).padStart(8)}  (-${saved}%)`,
  )

  if (!keepOriginals) await unlink(inputPath)
}

if (!dryRun) {
  const saved = Math.round((1 - totalAfter / totalBefore) * 100)
  console.log(
    `\n${sources.length} imágenes: ${formatBytes(totalBefore)} → ${formatBytes(totalAfter)} (-${saved}%)`,
  )
}
