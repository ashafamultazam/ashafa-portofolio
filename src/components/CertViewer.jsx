import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { previewUrl } from '../lib/assets'
import IconTile from './IconTile'

/**
 * Pratinjau sertifikat yang ringan: hanya menampilkan gambar (.webp) yang sudah dipakai kartu,
 * jadi TIDAK ada PDF.js, tidak ada unduhan tambahan. Sengaja tanpa tombol download, zoom, rotate,
 * atau "buka tab baru".
 *
 * Interaksi: Esc / klik latar / tombol X menutup · ← → atau geser (HP) pindah sertifikat ·
 * fokus dikunci di dalam dialog lalu dikembalikan ke kartu yang dibuka.
 *
 * Catatan jujur: ini mempersulit, bukan mencegah. Siapa pun tetap bisa screenshot.
 */

function ViewerImage({ src, alt, reduce }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className="relative inline-block max-w-full select-none">
      {!loaded && <div className="absolute inset-0 thumb-skeleton rounded-lg" aria-hidden="true" />}
      <img
        src={src}
        alt={alt}
        draggable={false}
        onLoad={() => setLoaded(true)}
        style={{ transition: reduce ? 'none' : 'opacity 0.3s' }}
        className={`block max-w-full h-auto w-auto max-h-[68dvh] min-h-[12rem] rounded-lg bg-white shadow-2xl ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {/* lapisan transparan: menahan seret-gambar dan menu klik kanan "simpan gambar" */}
      <div className="absolute inset-0" onContextMenu={(e) => e.preventDefault()} aria-hidden="true" />
    </div>
  )
}

export default function CertViewer({ items, index, color, icon, onClose, onNavigate }) {
  const reduce = useReducedMotion()
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const cert = items[index]
  const total = items.length

  // Tutup dengan animasi keluar CSS lalu lepas elemen secara eksplisit (tidak bergantung AnimatePresence,
  // yang sempat macet di dalam portal setelah pindah sertifikat dan meninggalkan overlay transparan).
  const [closing, setClosing] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  const requestClose = useCallback(() => {
    if (timer.current) return
    if (reduce) return onClose()
    setClosing(true)
    timer.current = setTimeout(onClose, 170)
  }, [reduce, onClose])

  const go = useCallback(
    (dir) => {
      const next = index + dir
      if (next >= 0 && next < total) onNavigate(next)
    },
    [index, total, onNavigate],
  )

  // kunci scroll halaman, fokus ke tombol tutup, lalu kembalikan fokus saat ditutup
  useEffect(() => {
    const opener = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      opener?.focus?.()
    }
  }, [])

  // keyboard: Esc, panah, dan jebakan fokus (Tab berputar di dalam dialog)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        requestClose()
      } else if (e.key === 'ArrowLeft') {
        go(-1)
      } else if (e.key === 'ArrowRight') {
        go(1)
      } else if (e.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll('button:not([disabled])')
        if (!focusable?.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [go, requestClose])

  // muat lebih awal gambar sebelum/sesudahnya supaya pindah terasa instan
  useEffect(() => {
    ;[index - 1, index + 1].forEach((i) => {
      if (items[i]) new Image().src = previewUrl(items[i].preview)
    })
  }, [index, items])

  const onDragEnd = (_, info) => {
    if (info.offset.x < -70 || info.velocity.x < -500) go(1)
    else if (info.offset.x > 70 || info.velocity.x > 500) go(-1)
  }

  const navBtn =
    'h-11 min-w-11 px-3 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700/60 bg-navy-900/70 text-xs font-mono text-slate-200 transition-colors hover:text-white hover:border-slate-400 disabled:opacity-30 disabled:hover:border-slate-700/60 disabled:hover:text-slate-200'

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-viewer-title"
      data-closing={closing}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) requestClose()
      }}
      className="cv-backdrop fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-navy-950/90 backdrop-blur-md"
    >
      <div
        className="cv-panel w-full max-w-4xl max-h-[94dvh] flex flex-col overflow-hidden rounded-2xl bg-navy-900/95 shadow-2xl border"
        style={{ borderColor: `${color}55`, boxShadow: `0 0 60px ${color}22, 0 30px 80px rgba(0,0,0,.6)` }}
      >
        {/* kepala */}
        <header className="flex items-start gap-3 px-4 sm:px-5 py-3.5 border-b border-slate-700/50 bg-navy-800/70">
          <span className="hidden sm:block">
            <IconTile name={icon} color={color} />
          </span>
          <div className="min-w-0 flex-1">
            <h3 id="cert-viewer-title" className="font-display font-700 text-sm sm:text-base text-slate-100 leading-snug">
              {cert.title}
            </h3>
            <p className="font-mono text-[11px] sm:text-xs text-slate-400 mt-0.5">
              {cert.issuer} · {cert.period}
            </p>
          </div>
          <span className="hidden sm:block font-mono text-xs text-slate-400 tabular-nums mt-2.5">
            {index + 1} / {total}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={requestClose}
            aria-label="Tutup pratinjau"
            className="w-11 h-11 -mt-0.5 -mr-1 shrink-0 inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {/* gambar (bisa digeser di HP; area ini scroll bila sertifikat tinggi) */}
        <div className="flex-1 min-h-0 overflow-auto bg-navy-950/60 p-3 sm:p-6 flex items-start justify-center">
          <motion.div
            key={cert.preview}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={onDragEnd}
            style={{ touchAction: 'pan-y' }}
            className="max-w-full"
          >
            <ViewerImage src={previewUrl(cert.preview)} alt={`Pratinjau sertifikat ${cert.title}`} reduce={reduce} />
          </motion.div>
        </div>

        {/* kaki: navigasi */}
        <footer className="flex items-center justify-between gap-3 px-3 sm:px-5 py-3 border-t border-slate-700/50 bg-navy-800/70">
          <button type="button" onClick={() => go(-1)} disabled={index === 0} aria-label="Sertifikat sebelumnya" className={navBtn}>
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Sebelumnya</span>
          </button>

          <p className="sm:hidden font-mono text-xs text-slate-400 tabular-nums">
            {index + 1} / {total}
          </p>
          <div className="hidden sm:flex flex-wrap justify-center gap-1.5 min-w-0">
            {cert.topics.slice(0, 4).map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded text-[11px] font-mono border"
                style={{ color, borderColor: `${color}33`, background: `${color}12` }}
              >
                {t}
              </span>
            ))}
          </div>

          <button type="button" onClick={() => go(1)} disabled={index === total - 1} aria-label="Sertifikat berikutnya" className={navBtn}>
            <span className="hidden sm:inline">Berikutnya</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </footer>
      </div>
    </div>,
    document.body,
  )
}
