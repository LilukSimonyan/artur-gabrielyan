// Builds web-ready artwork images from the full-size files in originals/.
//
//   originals/image/oil-image/kind.jpg -> public/image/oil-image/kind-600w.jpg   gallery grid (phones)
//                                         public/image/oil-image/kind-1200w.jpg  gallery grid (retina / desktop)
//                                         public/image/oil-image/kind.jpg        detail view on phones (3200px)
//                                         public/image/oil-image/kind-full.jpg   detail view on larger screens:
//                                                                                full original resolution
//
// Gallery files are small and quick (quality 80). Detail files are made for
// looking closely: full 4:4:4 colour, colour profile kept, quality 88 (3200px)
// and 92 (full resolution). Run `npm run images` after adding or replacing
// artwork; only changed originals are re-processed.
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const SRC = path.resolve('originals')
const OUT = path.resolve('public')
const LARGE = 3200
const GALLERY_WIDTHS = [600, 1200]

const GALLERY_JPEG = { quality: 80, mozjpeg: true, progressive: true }
const LARGE_JPEG = { quality: 88, mozjpeg: true, chromaSubsampling: '4:4:4', progressive: true }
const FULL_JPEG = { quality: 92, mozjpeg: true, chromaSubsampling: '4:4:4', progressive: true }

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) yield* walk(full)
    else if (/\.(jpe?g|png)$/i.test(entry.name)) yield full
  }
}

const withSuffix = (file, suffix) => file.replace(/(\.[^.]+)$/, `-${suffix}$1`)
const isFresh = (out, src) => fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs

async function save(src, out, resize, jpeg) {
  fs.mkdirSync(path.dirname(out), { recursive: true })
  let img = sharp(src).rotate()
  if (resize) img = img.resize({ ...resize, withoutEnlargement: true })
  img = img.keepIccProfile()
  img = /\.png$/i.test(src) ? img.png({ compressionLevel: 9 }) : img.jpeg(jpeg)
  await img.toFile(out)
}

const expected = new Set()
const totals = { gallery: 0, large: 0, full: 0 }
let done = 0, skipped = 0

for (const src of walk(SRC)) {
  // NFC: macOS may store accented Cyrillic names (ё, й) decomposed; URLs in code use the composed form
  const out = path.join(OUT, path.relative(SRC, src)).normalize('NFC')
  const meta = await sharp(src).metadata()
  const rotated = (meta.orientation ?? 1) >= 5
  const width = rotated ? meta.height : meta.width
  const height = rotated ? meta.width : meta.height

  const targets = [['large', out, { width: LARGE, height: LARGE, fit: 'inside' }, LARGE_JPEG]]
  for (const w of GALLERY_WIDTHS) {
    if (width > w) targets.push(['gallery', withSuffix(out, `${w}w`), { width: w }, GALLERY_JPEG])
  }
  // Only worth a separate file when the original is bigger than the 3200px version
  if (Math.max(width, height) > LARGE) targets.push(['full', withSuffix(out, 'full'), null, FULL_JPEG])

  for (const [kind, file, resize, jpeg] of targets) {
    expected.add(file)
    if (isFresh(file, src)) skipped++
    else { await save(src, file, resize, jpeg); done++ }
    totals[kind] += fs.statSync(file).size
  }
}

// Remove generated files that are no longer produced (e.g. old -800w/-1600w sizes)
let removed = 0
for (const file of walk(OUT)) {
  if (/-(\d+w|full)\.[^.]+$/i.test(file) && !expected.has(file)) { fs.unlinkSync(file); removed++ }
}

const mb = (n) => (n / 1024 / 1024).toFixed(0) + ' MB'
console.log(`${done} written, ${skipped} up to date, ${removed} old files removed`)
console.log(`gallery: ${mb(totals.gallery)}, 3200px: ${mb(totals.large)}, full resolution: ${mb(totals.full)}`)
