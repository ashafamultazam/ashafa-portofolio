// Cahaya lembut yang mengikuti kursor di dalam kartu. Hanya menulis variabel CSS (--mx, --my),
// tidak memakai state React, jadi tidak memicu render ulang. Gaya ada di neon.css (.spot).
export function spotlight(e) {
  if (e.pointerType === 'touch') return
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}
