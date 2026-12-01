// ─── Lokasi aset sertifikat (satu-satunya tempat yang perlu diubah) ───
//
//   public/preview/         → file PDF sertifikat        (field `file`    di portfolio.js)
//   public/preview/thumb/   → gambar thumbnail (.webp)   (field `preview` di portfolio.js)
//
// Di portfolio.js cukup tulis NAMA FILE-nya saja, mis. preview: 'aws-ai-academy.webp'.
// PENTING: nama folder & file harus huruf kecil/besar-nya persis sama. GitHub Pages
// (Linux) membedakan huruf besar-kecil, sedangkan Windows tidak.

const BASE = import.meta.env.BASE_URL

export const PDF_DIR = 'preview'
export const THUMB_DIR = 'preview/thumb'

const isExternal = (s) => /^https?:\/\//i.test(s)

// Encode tiap segmen supaya spasi, &, (, ), # di nama file tidak merusak URL
const encodePath = (p) => p.split('/').map(encodeURIComponent).join('/')

const build = (dir, name) => (isExternal(name) ? name : `${BASE}${dir}/${encodePath(name)}`)

export const pdfUrl = (name) => (name ? build(PDF_DIR, name) : null)
export const thumbUrl = (name) => (name ? build(THUMB_DIR, name) : null)
