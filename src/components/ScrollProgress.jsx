import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

/** Garis tipis di tepi atas layar yang menunjukkan sejauh mana halaman sudah dibaca. Hanya animasi transform. */
export default function ScrollProgress() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-teal-400 via-teal-300 to-amber-400 shadow-[0_0_10px_rgba(45,212,191,0.6)]"
    />
  )
}
