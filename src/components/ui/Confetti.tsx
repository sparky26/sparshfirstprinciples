import { useState, useCallback, useImperativeHandle, forwardRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const COLORS = ['#4B2D8E', '#7652C1', '#00A5A5', '#6ABF23', '#E87722', '#9478D4', '#D3C8F0']
const PARTICLE_COUNT = 30

interface Particle {
  id: number
  x: number
  y: number
  color: string
  rotation: number
  size: number
}

export interface ConfettiHandle {
  fire: () => void
}

export const Confetti = forwardRef<ConfettiHandle>(function Confetti(_, ref) {
  const [particles, setParticles] = useState<Particle[]>([])

  const fire = useCallback(() => {
    const newParticles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 300,
      y: -(100 + Math.random() * 200),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotation: Math.random() * 720,
      size: 6 + Math.random() * 6,
    }))
    setParticles(newParticles)
    setTimeout(() => setParticles([]), 1200)
  }, [])

  useImperativeHandle(ref, () => ({ fire }))

  return (
    <div className="pointer-events-none fixed inset-0 z-[300] overflow-hidden">
      <AnimatePresence>
        {particles.map(p => (
          <motion.div
            key={p.id}
            initial={{ opacity: 1, x: '50vw', y: '50vh', scale: 0 }}
            animate={{
              opacity: [1, 1, 0],
              x: `calc(50vw + ${p.x}px)`,
              y: `calc(50vh + ${p.y}px)`,
              scale: [0, 1.2, 0.5],
              rotate: p.rotation,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 + Math.random() * 0.4, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              width: p.size,
              height: p.size,
              borderRadius: Math.random() > 0.5 ? '50%' : '2px',
              backgroundColor: p.color,
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  )
})
