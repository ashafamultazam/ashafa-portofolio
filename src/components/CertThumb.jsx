import { useEffect, useRef, useState } from 'react'
import IconTile from './IconTile'

/**
 * Thumbnail sertifikat (gambar .webp dari public/preview/thumb/).
 * - ruang gambar dipesan lewat aspect-ratio, jadi layout tidak melompat saat gambar tiba (CLS)
 * - skeleton saat memuat, fade-in setelah siap
 * - kalau gambar gagal dimuat: tampilkan ikon kategori, bukan kotak rusak
 */
export default function CertThumb({ src, title, icon = 'award', color = '#2DD4BF', ratio = 'aspect-[16/10]', children }) {
  const [state, setState] = useState(src ? 'loading' : 'error') // loading | ready | error
  const imgRef = useRef(null)

  // gambar yang sudah ada di cache bisa selesai sebelum onLoad terpasang
  useEffect(() => {
    const el = imgRef.current
    if (el?.complete && el.naturalWidth > 0) setState('ready')
  }, [src])

  return (
    <div className={`relative ${ratio} overflow-hidden bg-navy-800 border-b border-slate-700/30`}>
      {src && state !== 'error' && (
        <>
          {state === 'loading' && <div className="absolute inset-0 thumb-skeleton" aria-hidden="true" />}
          <img
            ref={imgRef}
            src={src}
            alt={`Pratinjau sertifikat ${title}`}
            width={860}
            height={540}
            loading="lazy"
            decoding="async"
            draggable={false}
            onLoad={() => setState('ready')}
            onError={() => {
              if (import.meta.env.DEV) console.warn('[CertThumb] thumbnail tidak ditemukan:', src)
              setState('error')
            }}
            className={`w-full h-full object-cover object-top transition-[opacity,transform] duration-500 group-hover:scale-[1.03] ${
              state === 'ready' ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </>
      )}

      {state === 'error' && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${color}22, transparent 70%)` }}
        >
          <IconTile name={icon} color={color} size="lg" />
        </div>
      )}

      {children}
    </div>
  )
}
