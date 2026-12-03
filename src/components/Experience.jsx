import { useId, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Briefcase, ChevronDown, MapPin, Users } from 'lucide-react'
import { ORGANIZATIONS, PROFESSIONAL_EXPERIENCE } from '../data/portfolio'
import IconTile from './IconTile'
import { spotlight } from '../lib/spotlight'
import './neon.css'

/**
 * Dua kolom berdampingan: Kerja & Magang (kiri) dan Organisasi (kanan).
 * Di layar kecil kolom ditumpuk, Kerja & Magang di atas.
 * Tiap kolom berupa timeline; yang terbaru di atas. Poin yang panjang diringkas (bisa dibuka).
 */

const PREVIEW_POINTS = 3

// Urutan: yang terbaru di atas. Periode boleh ditulis bebas ("Februari 2026 – Maret 2026",
// "November 2026 – Saat ini", "2022 – 2023"). Bulan ikut dibandingkan (bukan hanya tahun),
// dan "Saat ini / Sekarang / Present" dianggap paling baru.
const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, mei: 5, may: 5, jun: 6, jul: 7, agu: 8, aug: 8, sep: 9, okt: 10, oct: 10, nov: 11, des: 12, dec: 12 }
const ONGOING = /saat ini|sekarang|present|now|current/i

function monthIndex(text, fallbackMonth) {
  const year = text.match(/\d{4}/)
  if (!year) return null
  const word = text.toLowerCase().match(/[a-z]{3,}/)
  const month = word ? MONTHS[word[0].slice(0, 3)] : undefined
  return Number(year[0]) * 12 + (month ?? fallbackMonth)
}

function periodRange(period = '') {
  const [from = '', to = ''] = period.split(/\s*[–—]\s*|\s+-\s+/)
  const start = monthIndex(from, 1) ?? 0
  const end = ONGOING.test(to) ? Infinity : monthIndex(to, 12) ?? start
  return { start, end }
}

const byRecent = (list) =>
  list
    .map((item, i) => ({ item, i, ...periodRange(item.period) }))
    .sort((a, b) => b.end - a.end || b.start - a.start || a.i - b.i) // sama persis: urutan asli dipertahankan
    .map(({ item }) => item)

const COLUMNS = [
  {
    id: 'work',
    title: 'Kerja & Magang',
    caption: 'Pengalaman profesional',
    Icon: Briefcase,
    color: '#FBBF24',
    empty: 'Pengalaman kerja dan magang akan tampil di sini.',
    items: byRecent(PROFESSIONAL_EXPERIENCE).map((e) => ({
      name: e.company,
      role: e.role,
      tag: e.type || 'Profesional',
      location: e.location,
      period: e.period,
      icon: e.icon || 'briefcase',
      points: e.points || [],
    })),
  },
  {
    id: 'org',
    title: 'Organisasi',
    caption: 'Kepemimpinan & kegiatan',
    Icon: Users,
    color: '#2DD4BF',
    empty: 'Pengalaman organisasi akan tampil di sini.',
    items: byRecent(ORGANIZATIONS).map((o) => ({
      name: o.org,
      role: o.role,
      tag: 'Organisasi',
      location: o.location,
      period: o.period,
      icon: o.icon || 'users',
      points: o.events || [],
    })),
  },
]

function ExperienceCard({ item, color, index, reduce }) {
  const [open, setOpen] = useState(false)
  const listId = useId()
  const extra = item.points.length - PREVIEW_POINTS
  const visible = open ? item.points : item.points.slice(0, PREVIEW_POINTS)

  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-8"
    >
      {/* titik timeline */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-7 w-3.5 h-3.5 rounded-full border-2 bg-navy-900"
        style={{ borderColor: color, boxShadow: `0 0 12px ${color}80` }}
      />

      <article onPointerMove={spotlight} style={{ '--neon': color }} className="spot rounded-2xl p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <IconTile name={item.icon} color={color} size="lg" />
          <div className="min-w-0">
            <h4 className="font-display font-700 text-lg text-slate-50 leading-snug">{item.role}</h4>
            <p className="text-sm font-medium mt-0.5" style={{ color }}>
              {item.name}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mt-4 text-xs text-slate-300">
          <span className="font-mono border rounded-full px-3 py-1" style={{ borderColor: `${color}40` }}>
            {item.period}
          </span>
          {item.location && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              {item.location}
            </span>
          )}
          <span
            className="font-mono px-2.5 py-0.5 rounded-md border"
            style={{ color, borderColor: `${color}40`, background: `${color}14` }}
          >
            {item.tag}
          </span>
        </div>

        {item.points.length > 0 && (
          <>
            <ul id={listId} className="mt-5 space-y-2.5">
              {visible.map((point, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                  <span aria-hidden="true" className="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: color }} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {extra > 0 && (
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls={listId}
                className="mt-2 -mb-2 min-h-[44px] inline-flex items-center gap-1.5 text-xs font-mono underline-offset-4 hover:underline"
                style={{ color }}
              >
                {open ? 'Ringkas' : `Lihat ${extra} poin lainnya`}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
            )}
          </>
        )}
      </article>
    </motion.li>
  )
}

function Column({ col, reduce }) {
  const { Icon, color } = col
  const headingId = `exp-${col.id}`

  return (
    <div>
      <div className="flex items-center gap-3 pb-4 mb-6 border-b border-slate-700/40">
        <span
          aria-hidden="true"
          className="w-10 h-10 rounded-lg inline-flex items-center justify-center border"
          style={{ color, borderColor: `${color}40`, background: `${color}14` }}
        >
          <Icon className="w-5 h-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 id={headingId} className="font-display font-700 text-xl text-slate-100 leading-tight">
            {col.title}
          </h3>
          <p className="font-mono text-xs text-slate-400 mt-0.5">{col.caption}</p>
        </div>
        <span className="font-mono text-xs px-2.5 py-1 rounded-full border text-slate-300 border-slate-600/70 tabular-nums">
          {col.items.length}
        </span>
      </div>

      {col.items.length > 0 ? (
        <ol aria-labelledby={headingId} className="relative space-y-5">
          {/* garis timeline */}
          <span
            aria-hidden="true"
            className="absolute left-[6px] top-8 bottom-6 w-px"
            style={{ background: `linear-gradient(${color}66, transparent)` }}
          />
          {col.items.map((item, i) => (
            <ExperienceCard key={`${item.name}-${item.role}`} item={item} color={color} index={i} reduce={reduce} />
          ))}
        </ol>
      ) : (
        <p className="rounded-2xl border border-dashed border-slate-600/60 p-6 text-sm text-slate-400">{col.empty}</p>
      )}
    </div>
  )
}

export default function Experience() {
  const reduce = useReducedMotion()

  return (
    <section id="experience" className="section-base relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="flex items-center gap-4 mb-14" data-aos="fade-right">
          <div className="w-10 h-10 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-teal-400" aria-hidden="true" />
          </div>
          <div>
            <p className="font-mono text-xs text-teal-500 tracking-widest mb-0.5">06 / EXPERIENCE</p>
            <h2 className="font-display font-700 text-3xl text-slate-100">Pengalaman</h2>
          </div>
          <div className="flex-1 h-px bg-gradient-to-r from-teal-500/20 to-transparent ml-4" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-14 items-start">
          {COLUMNS.map((col) => (
            <Column key={col.id} col={col} reduce={reduce} />
          ))}
        </div>
      </div>
    </section>
  )
}
