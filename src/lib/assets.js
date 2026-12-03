// ─── Lokasi aset sertifikat (satu-satunya tempat yang perlu diubah) ───
//
//   public/preview/thumb/   → gambar pratinjau sertifikat (.webp)   (field `preview` di portfolio.js)
//
// Di portfolio.js cukup tulis NAMA FILE-nya, mis. preview: 'aws-ai-academy.webp'.
// Situs hanya menampilkan gambar pratinjau; file PDF tidak dipublikasikan.
// PENTING: nama folder & file harus huruf kecil/besar-nya persis sama. GitHub Pages
// (Linux) membedakan huruf besar-kecil, sedangkan Windows tidak.

const BASE = import.meta.env.BASE_URL

export const THUMB_DIR = 'preview/thumb'

const isExternal = (s) => /^https?:\/\//i.test(s)

// Encode tiap segmen supaya spasi, (, ), # di nama file tidak merusak URL
const encodePath = (p) => p.split('/').map(encodeURIComponent).join('/')

export const thumbUrl = (name) => {
  if (!name) return null
  return isExternal(name) ? name : `${BASE}${THUMB_DIR}/${encodePath(name)}`
}
