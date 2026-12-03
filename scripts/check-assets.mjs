// Cek aset sertifikat sebelum build:
//  1. folder harus persis public/preview/thumb (GitHub Pages case-sensitive, Windows tidak)
//  2. setiap `preview` di portfolio.js harus ada di folder itu dengan huruf yang persis sama
//  3. setiap sertifikat harus punya `category` yang valid
//  4. peringatan: PDF di public/ ikut terpublikasi dan bisa diunduh siapa pun
//
//   npm run check:assets     → jalan manual
//   npm run build / deploy   → jalan otomatis (lewat "prebuild")

import { readdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const PREVIEW_DIR = join(root, 'public', 'preview')
const THUMB_DIR = join(PREVIEW_DIR, 'thumb')

const { CERTIFICATIONS, CERT_CATEGORIES } = await import(pathToFileURL(join(root, 'src/data/portfolio.js')).href)

const errors = []
const warnings = []

// 1) Nama folder (readdir mengembalikan nama asli di disk, jadi huruf besar-kecil terdeteksi)
const publicNames = existsSync(join(root, 'public')) ? readdirSync(join(root, 'public')) : []
if (!publicNames.includes('preview')) {
  const wrong = publicNames.find((n) => n.toLowerCase() === 'preview')
  errors.push(wrong ? `Folder public/${wrong} harus diganti namanya menjadi huruf kecil: public/preview` : 'Folder public/preview tidak ditemukan.')
}
const previewNames = existsSync(PREVIEW_DIR) ? readdirSync(PREVIEW_DIR) : []
if (!previewNames.includes('thumb')) {
  const wrong = previewNames.find((n) => ['thumb', 'thumbs'].includes(n.toLowerCase()))
  errors.push(wrong ? `Folder public/preview/${wrong} harus bernama persis: public/preview/thumb` : 'Folder public/preview/thumb tidak ditemukan.')
}

// 2 & 3) File thumbnail dan kategori
const thumbFiles = new Set(existsSync(THUMB_DIR) ? readdirSync(THUMB_DIR) : [])
const validCats = new Set(CERT_CATEGORIES.map((c) => c.id))
const isUrl = (s) => /^https?:\/\//i.test(s)
const RISKY = /[&#%?]/ // karakter ini merusak URL di server dev/preview Vite
const used = new Set()

for (const cert of CERTIFICATIONS) {
  if (!validCats.has(cert.category)) {
    errors.push(`"${cert.title}" → category: '${cert.category}' tidak valid. Pilih salah satu: ${[...validCats].join(', ')}`)
  }
  const name = cert.preview
  if (!name) {
    warnings.push(`"${cert.title}" tidak punya preview (kartu akan menampilkan ikon pengganti).`)
    continue
  }
  if (isUrl(name)) continue
  used.add(name)
  if (RISKY.test(name)) {
    errors.push(`"${cert.title}" → preview: '${name}' memakai karakter & # % ? — ganti nama file (mis. pakai tanda '-')`)
  } else if (!thumbFiles.has(name)) {
    const near = [...thumbFiles].find((f) => f.toLowerCase() === name.toLowerCase())
    errors.push(
      near
        ? `"${cert.title}" → preview: '${name}' beda huruf besar-kecil dengan file asli '${near}'`
        : `"${cert.title}" → preview: '${name}' tidak ditemukan di public/preview/thumb`,
    )
  }
}

// 4) Peringatan
for (const f of thumbFiles) if (!used.has(f)) warnings.push(`Thumbnail tidak dipakai: public/preview/thumb/${f}`)
for (const f of previewNames) {
  if (/\.pdf$/i.test(f)) warnings.push(`PDF ikut terpublikasi dan bisa diunduh publik: public/preview/${f} (situs tidak membutuhkannya lagi; pindahkan keluar dari public/)`)
}

warnings.forEach((w) => console.warn(`⚠  ${w}`))
if (errors.length) {
  console.error('\n✖ Aset sertifikat bermasalah:')
  errors.forEach((e) => console.error(`  - ${e}`))
  process.exit(1)
}
console.log(`✔ ${CERTIFICATIONS.length} sertifikat: kategori valid, semua thumbnail ditemukan dengan huruf yang persis sama.`)
