import { motion, useScroll, useSpring } from 'framer-motion'

export function ReadingProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-700 via-brand-500 to-teal-500 origin-left z-[300]"
      style={{ scaleX }}
    />
  )
}
