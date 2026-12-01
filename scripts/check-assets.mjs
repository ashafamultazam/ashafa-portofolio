// Cek bahwa semua thumbnail & PDF sertifikat yang dipakai di portfolio.js benar-benar ada
// dengan HURUF BESAR-KECIL yang persis sama (GitHub Pages case-sensitive, Windows tidak).
//
//   npm run check:assets     → jalan manual
//   npm run build / deploy   → jalan otomatis (lewat "prebuild")

import { readdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const PDF_DIR = join(root, 'public', 'preview')
const THUMB_DIR = join(PDF_DIR, 'thumb')

const { CERTIFICATIONS } = await import(pathToFileURL(join(root, 'src/data/portfolio.js')).href)

const errors = []
const warnings = []

// 1) Nama folder harus persis "preview" dan "thumb" (readdir mengembalikan nama asli di disk)
const publicNames = existsSync(join(root, 'public')) ? readdirSync(join(root, 'public')) : []
if (!publicNames.includes('preview')) {
  const wrong = publicNames.find((n) => n.toLowerCase() === 'preview')
  errors.push(
    wrong
      ? `Folder public/${wrong} harus diganti namanya menjadi huruf kecil: public/preview`
      : 'Folder public/preview tidak ditemukan.'
  )
}
const previewNames = existsSync(PDF_DIR) ? readdirSync(PDF_DIR) : []
if (!previewNames.includes('thumb')) {
  const wrong = previewNames.find((n) => n.toLowerCase() === 'thumb' || n.toLowerCase() === 'thumbs')
  errors.push(
    wrong
      ? `Folder public/preview/${wrong} harus bernama persis: public/preview/thumb`
      : 'Folder public/preview/thumb tidak ditemukan.'
  )
}

// 2) Setiap file yang dirujuk harus ada dengan nama persis sama
const pdfFiles = new Set(previewNames)
const thumbFiles = new Set(existsSync(THUMB_DIR) ? readdirSync(THUMB_DIR) : [])
const isUrl = (s) => /^https?:\/\//i.test(s)

// Karakter ini merusak URL di server dev/preview Vite (file jadi "tidak ketemu"), jadi dilarang di nama file
const RISKY = /[&#%?]/

const check = (set, name, dirLabel, cert, field) => {
  if (!name || isUrl(name)) return
  if (RISKY.test(name)) {
    errors.push(`"${cert.title}" → ${field}: '${name}' memakai karakter & # % ? — ganti nama file (mis. pakai tanda '-')`)
    return
  }
  if (set.has(name)) return
  const near = [...set].find((f) => f.toLowerCase() === name.toLowerCase())
  errors.push(
    near
      ? `"${cert.title}" → ${field}: '${name}' beda huruf besar-kecil dengan file asli '${near}' di ${dirLabel}`
      : `"${cert.title}" → ${field}: '${name}' tidak ditemukan di ${dirLabel}`
  )
}

const usedPdf = new Set()
const usedThumb = new Set()
for (const cert of CERTIFICATIONS) {
  check(thumbFiles, cert.preview, 'public/preview/thumb', cert, 'preview')
  check(pdfFiles, cert.file, 'public/preview', cert, 'file')
  if (cert.preview) usedThumb.add(cert.preview)
  if (cert.file) usedPdf.add(cert.file)
}

// 3) Info: file yang ada di folder tapi tidak dipakai (ikut ter-publish ke publik!)
for (const f of pdfFiles) if (f !== 'thumb' && !usedPdf.has(f)) warnings.push(`PDF tidak dipakai (tetap bisa diakses publik): public/preview/${f}`)
for (const f of thumbFiles) if (!usedThumb.has(f)) warnings.push(`Thumbnail tidak dipakai: public/preview/thumb/${f}`)

warnings.forEach((w) => console.warn(`⚠  ${w}`))
if (errors.length) {
  console.error('\n✖ Aset sertifikat bermasalah:')
  errors.forEach((e) => console.error(`  - ${e}`))
  process.exit(1)
}
console.log(`✔ ${CERTIFICATIONS.length} sertifikat: semua thumbnail & PDF ditemukan dengan huruf yang persis sama.`)
