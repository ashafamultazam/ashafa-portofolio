// Pemisah antar-section: garis teal tipis yang memudar di kedua ujung, dengan cahaya lembut.
// Murni dekoratif (aria-hidden), jadi tidak dibaca pembaca layar.
export default function Divider() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8" aria-hidden="true">
      <div className="h-px bg-gradient-to-r from-transparent via-teal-400/55 to-transparent shadow-[0_0_14px_rgba(45,212,191,0.35)]" />
    </div>
  )
}
