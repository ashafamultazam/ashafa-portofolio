import { useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Award, Calendar, ChevronDown, Eye, Star } from 'lucide-react'
import { CERTIFICATIONS, CERT_CATEGORIES } from '../data/portfolio'
import { thumbUrl } from '../lib/assets'
import { spotlight } from '../lib/spotlight'
import IconTile from './IconTile'
import CertThumb from './CertThumb'
import CertViewer from './CertViewer'
import './neon.css'

/**
 * Sertifikasi dikelompokkan jadi 3 kategori (lihat CERT_CATEGORIES & field `category` di portfolio.js).
 * Kartu kategori bekerja sebagai tab. Klik sertifikat membuka pratinjau gambar (tanpa PDF).
 */

const INITIAL_VISIBLE = 6 // sisanya di balik tombol "Lihat semua", supaya halaman tidak terlalu panjang
const MAX_TOPICS = 3

function CategoryTab({ cat, count, selected, onSelect, tabRef, onKeyDown }) {
  return (
    <button
      ref={tabRef}
      type="button"
      role="tab"
      id={`certtab-${cat.id}`}
      aria-selected={selected}
      aria-controls="cert-panel"
      tabIndex={selected ? 0 : -1}
      onClick={onSelect}
      onKeyDown={onKeyDown}
      onPointerMove={spotlight}
      style={{ '--neon': cat.color }}
      className="cat-card spot w-full min-h-[44px]"
    >
      <span className="flex items-start gap-4">
        <IconTile name={cat.icon} color={cat.color} size="lg" />
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-3">
            <span className="font-display font-700 text-lg text-slate-100">{cat.label}</span>
            <span className="font-mono text-xs tabular-nums" style={{ color: cat.color }}>
              {count} sertifikat
            </span>
          </span>
          <span className="block text-sm text-slate-400 leading-relaxed mt-1">{cat.desc}</span>
        </span>
      </span>
    </button>
  )
}

function CertCard({ cert, cat, index, reduce, onOpen }) {
  const color = cat.color
  const extraTopics = cert.topics.length - MAX_TOPICS

  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: Math.min(index, 8) * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <article onPointerMove={spotlight} style={{ '--neon': color }} className="spot group h-full rounded-2xl overflow-hidden flex flex-col">
        <CertThumb src={thumbUrl(cert.preview)} title={cert.title} icon={cat.icon} color={color}>
          {cert.highlight && (
            <span
              className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-navy-950/90 border border-white/10 font-mono text-[11px] font-medium"
              style={{ color }}
            >
              <Star className="w-3 h-3" aria-hidden="true" />
              Featured
            </span>
          )}
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-navy-950/90 border border-white/10 text-[11px] font-mono text-slate-100 transition-colors group-hover:text-white">
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            Preview
          </span>
        </CertThumb>

        <div className="p-5 flex flex-col flex-1">
          <p className="font-mono text-[11px] leading-snug" style={{ color }}>
            {cert.issuer}
          </p>

          {/* "stretched button": seluruh kartu bisa diklik, tapi tetap satu kontrol yang valid untuk pembaca layar */}
          <h3 className="font-display font-700 text-base text-slate-100 leading-snug mt-1.5">
            <button
              type="button"
              onClick={onOpen}
              aria-haspopup="dialog"
              aria-label={`Lihat pratinjau sertifikat ${cert.title} dari ${cert.issuer}`}
              className="text-left after:content-[''] after:absolute after:inset-0 focus-visible:outline-none"
            >
              {cert.title}
            </button>
          </h3>

          <div className="flex items-center gap-2 text-slate-400 text-xs mt-3">
            <Calendar className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span className="font-mono">{cert.period}</span>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap mt-auto pt-4">
            {cert.topics.slice(0, MAX_TOPICS).map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded text-xs font-mono border"
                style={{ color, borderColor: `${color}33`, background: `${color}12` }}
              >
                {t}
              </span>
            ))}
            {extraTopics > 0 && <span className="text-xs font-mono text-slate-400">+{extraTopics}</span>}
          </div>
        </div>
      </article>
    </motion.li>
  )
}

export default function Certifications() {
  const reduce = useReducedMotion()
  const [catId, setCatId] = useState(CERT_CATEGORIES[0].id)
  const [expanded, setExpanded] = useState(false)
  const [viewer, setViewer] = useState(null) // indeks sertifikat yang dibuka, null = tertutup
  const tabRefs = useRef([])

  // kelompokkan sekali; yang "Featured" tampil lebih dulu, urutan lain mengikuti portfolio.js
  const grouped = useMemo(
    () =>
      Object.fromEntries(
        CERT_CATEGORIES.map((c) => [
          c.id,
          CERTIFICATIONS.filter((x) => x.category === c.id).sort((a, b) => Number(!!b.highlight) - Number(!!a.highlight)),
        ]),
      ),
    [],
  )

  const cat = CERT_CATEGORIES.find((c) => c.id === catId)
  const list = grouped[catId]
  const shown = expanded ? list : list.slice(0, INITIAL_VISIBLE)
  const hidden = list.length - shown.length

  const select = (id) => {
    setCatId(id)
    setExpanded(false)
  }

  // pola tab ARIA: panah kiri/kanan memindah, Home/End ke ujung; fokus ikut berpindah
  const onTabKeyDown = (e, i) => {
    const last = CERT_CATEGORIES.length - 1
    const target = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key]
    if (target === undefined) return
    e.preventDefault()
    select(CERT_CATEGORIES[target].id)
    tabRefs.current[target]?.focus()
  }

  return (
    <section id="certifications" className="section-base relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="flex items-center gap-4 mb-3" data-aos="fade-right">
          <div className="w-10 h-10 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
            <Award className="w-5 h-5 text-teal-400" aria-hidden="true" />
          </div>
          <div>
            <p className="font-mono text-xs text-teal-500 tracking-widest mb-0.5">04 / CERTIFICATIONS</p>
            <h2 className="font-display font-700 text-3xl text-slate-100">Pelatihan & Sertifikasi</h2>
          </div>
          <div className="flex-1 h-px bg-gradient-to-r from-teal-500/20 to-transparent ml-4" />
        </div>
        <p className="text-sm text-slate-400 mb-8 max-w-2xl" data-aos="fade-up">
          {CERTIFICATIONS.length} sertifikat dalam {CERT_CATEGORIES.length} kategori. Pilih kategori, lalu klik sertifikat untuk melihat pratinjaunya.
        </p>

        {/* tiga kartu kategori */}
        <div role="tablist" aria-label="Kategori sertifikasi" className="grid md:grid-cols-3 gap-4" data-aos="fade-up">
          {CERT_CATEGORIES.map((c, i) => (
            <CategoryTab
              key={c.id}
              cat={c}
              count={grouped[c.id].length}
              selected={c.id === catId}
              onSelect={() => select(c.id)}
              onKeyDown={(e) => onTabKeyDown(e, i)}
              tabRef={(el) => (tabRefs.current[i] = el)}
            />
          ))}
        </div>

        <p className="sr-only" aria-live="polite">
          Kategori {cat.label}: {list.length} sertifikat
        </p>

        {/* daftar sertifikat pada kategori terpilih */}
        <div id="cert-panel" role="tabpanel" aria-labelledby={`certtab-${catId}`} className="mt-8">
          <ul key={catId} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {shown.map((cert, i) => (
              <CertCard key={cert.title} cert={cert} cat={cat} index={i} reduce={reduce} onOpen={() => setViewer(i)} />
            ))}
          </ul>

          {(hidden > 0 || (expanded && list.length > INITIAL_VISIBLE)) && (
            <div className="flex justify-center mt-8">
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                className="btn-outline min-h-[44px]"
              >
                {expanded ? 'Tampilkan lebih sedikit' : `Lihat ${hidden} sertifikat lainnya`}
                <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {viewer !== null && (
        <CertViewer
          items={list}
          index={viewer}
          color={cat.color}
          icon={cat.icon}
          onClose={() => setViewer(null)}
          onNavigate={setViewer}
        />
      )}
    </section>
  )
}
