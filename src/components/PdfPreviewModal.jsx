import { useEffect, useRef, useState } from 'react'
import { Download, ExternalLink, FileText, Loader2, RotateCw, X, ZoomIn, ZoomOut } from 'lucide-react'
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs'
import pdfWorkerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl

const MIN_ZOOM = 0.6
const MAX_ZOOM = 2.4
const ZOOM_STEP = 0.2

function PdfPage({ doc, pageNum, containerWidth, zoom, extraRotate }) {
  const canvasRef = useRef(null)
  const [rendering, setRendering] = useState(true)

  useEffect(() => {
    if (!doc || !containerWidth) return
    let cancelled = false
    let renderTask = null

    async function draw() {
      setRendering(true)
      try {
        const page = await doc.getPage(pageNum)
        if (cancelled) return

        const rotation = (page.rotate + extraRotate) % 360
        const baseViewport = page.getViewport({ scale: 1, rotation })
        const availableWidth = Math.max(240, containerWidth - 24)
        const fitScale = Math.min(availableWidth / baseViewport.width, 1.8)
        const cssScale = Math.max(0.2, fitScale * zoom)
        const dpr = Math.min(window.devicePixelRatio || 1, 2)

        const viewport = page.getViewport({ scale: cssScale * dpr, rotation })
        const canvas = canvasRef.current
        if (!canvas || cancelled) return

        canvas.width = Math.floor(viewport.width)
        canvas.height = Math.floor(viewport.height)
        canvas.style.width = `${Math.floor(viewport.width / dpr)}px`
        canvas.style.height = `${Math.floor(viewport.height / dpr)}px`

        const ctx = canvas.getContext('2d')
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        renderTask = page.render({ canvasContext: ctx, viewport })
        await renderTask.promise
        if (!cancelled) setRendering(false)
      } catch (err) {
        if (err?.name !== 'RenderingCancelledException' && !cancelled) {
          setRendering(false)
        }
      }
    }

    draw()
    return () => {
      cancelled = true
      renderTask?.cancel()
    }
  }, [doc, pageNum, containerWidth, zoom, extraRotate])

  return (
    <div className="relative flex flex-col items-center">
      {rendering && (
        <div className="absolute inset-0 flex items-center justify-center bg-navy-900/40 rounded-lg pointer-events-none">
          <Loader2 className="w-6 h-6 text-teal-400 animate-spin" aria-hidden="true" />
        </div>
      )}
      <canvas
        ref={canvasRef}
        className="rounded-lg shadow-2xl border border-slate-700/40 bg-white max-w-none"
        aria-label={`Halaman ${pageNum}`}
      />
    </div>
  )
}

export default function PdfPreviewModal({ cert, pdfUrl, onClose }) {
  const stageRef = useRef(null)
  const [stageWidth, setStageWidth] = useState(0)
  const [pdfDoc, setPdfDoc] = useState(null)
  const [numPages, setNumPages] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [zoom, setZoom] = useState(1)
  const [rotation, setRotation] = useState(cert.rotate || 0)

  // Kunci scroll halaman utama & dukung tombol Esc saat modal terbuka
  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  // Pantau lebar area preview agar pas di desktop maupun mobile
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const updateWidth = () => setStageWidth(el.clientWidth)
    updateWidth()
    if (!('ResizeObserver' in window)) return
    const ro = new ResizeObserver(updateWidth)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Muat dokumen PDF lewat PDF.js agar bisa dirender langsung di browser desktop & HP
  useEffect(() => {
    let active = true
    const loadingTask = pdfjsLib.getDocument({ url: pdfUrl })
    setLoading(true)
    setError('')
    setPdfDoc(null)
    setNumPages(0)
    setZoom(1)
    setRotation(cert.rotate || 0)

    loadingTask.promise
      .then((doc) => {
        if (!active) {
          doc.cleanup?.()
          return
        }
        setPdfDoc(doc)
        setNumPages(doc.numPages)
        setLoading(false)
      })
      .catch((err) => {
        if (!active) return
        if (import.meta.env.DEV) console.warn('[PdfPreviewModal] PDF gagal dimuat:', pdfUrl, err)
        setError('Preview PDF gagal dimuat di viewer. Anda tetap bisa membuka atau mengunduh file PDF langsung.')
        setLoading(false)
      })

    return () => {
      active = false
      loadingTask.destroy()
    }
  }, [pdfUrl, cert.rotate])

  const zoomOut = () => setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))))
  const zoomIn = () => setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))))
  const rotatePage = () => setRotation((r) => (r + 90) % 360)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className="fixed inset-0 z-[100] bg-navy-900/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-5"
    >
      <div className="w-full max-w-5xl h-[92dvh] flex flex-col rounded-2xl glass border border-teal-500/30 shadow-2xl overflow-hidden bg-navy-900/95">
        {/* Header & toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-700/50 bg-navy-800/80">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <div className="w-9 h-9 rounded-lg bg-teal-500/10 border border-teal-500/25 flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 text-teal-400" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3 id="pdf-modal-title" className="font-display font-700 text-sm sm:text-base text-slate-100 truncate">
                {cert.title}
              </h3>
              <p className="font-mono text-[11px] text-slate-400 truncate">
                {cert.issuer}
                {numPages > 0 ? ` • ${numPages} halaman` : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <div className="flex items-center rounded-lg border border-slate-700/60 bg-navy-900/70">
              <button
                type="button"
                onClick={zoomOut}
                disabled={zoom <= MIN_ZOOM}
                aria-label="Perkecil PDF"
                className="w-9 h-9 flex items-center justify-center text-slate-300 hover:text-teal-400 disabled:opacity-35 transition-colors"
              >
                <ZoomOut className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="px-1.5 font-mono text-xs text-slate-300 min-w-[3rem] text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={zoomIn}
                disabled={zoom >= MAX_ZOOM}
                aria-label="Perbesar PDF"
                className="w-9 h-9 flex items-center justify-center text-slate-300 hover:text-teal-400 disabled:opacity-35 transition-colors"
              >
                <ZoomIn className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={rotatePage}
              aria-label="Putar halaman 90 derajat"
              title="Putar 90°"
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-700/60 bg-navy-900/70 text-slate-300 hover:text-teal-400 hover:border-teal-500/40 transition-colors"
            >
              <RotateCw className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="h-9 px-3 inline-flex items-center gap-1.5 rounded-lg border border-teal-500/35 bg-teal-500/10 text-xs font-mono text-teal-300 hover:bg-teal-500/20 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Buka Tab Baru</span>
              <span className="sm:hidden">Tab</span>
            </a>

            <a
              href={pdfUrl}
              download={cert.file || true}
              className="h-9 px-3 inline-flex items-center gap-1.5 rounded-lg bg-teal-400 text-navy-900 text-xs font-mono font-semibold hover:bg-teal-300 transition-colors"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Download</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup preview PDF"
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-700/60 bg-navy-900/70 text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Konten PDF scrollable */}
        <div
          ref={stageRef}
          className="flex-1 overflow-auto p-3 sm:p-6 bg-navy-900/60 flex flex-col items-center gap-4"
        >
          {loading && (
            <div className="my-auto flex flex-col items-center gap-3 text-slate-300 py-12">
              <Loader2 className="w-8 h-8 text-teal-400 animate-spin" aria-hidden="true" />
              <p className="font-mono text-xs text-slate-400">Memuat dokumen PDF...</p>
            </div>
          )}

          {error && (
            <div className="my-auto max-w-md text-center space-y-4 py-10 px-4">
              <p className="text-sm text-slate-300 leading-relaxed">{error}</p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline !py-2 !px-4 !text-xs"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  Buka PDF
                </a>
                <a
                  href={pdfUrl}
                  download={cert.file || true}
                  className="btn-primary !py-2 !px-4 !text-xs"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Download PDF
                </a>
              </div>
            </div>
          )}

          {!loading &&
            !error &&
            pdfDoc &&
            Array.from({ length: numPages }, (_, idx) => (
              <PdfPage
                key={idx + 1}
                doc={pdfDoc}
                pageNum={idx + 1}
                containerWidth={stageWidth}
                zoom={zoom}
                extraRotate={rotation}
              />
            ))}
        </div>
      </div>
    </div>
  )
}
