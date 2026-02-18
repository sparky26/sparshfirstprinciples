import { useState, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/cn'

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface FlipCard {
  front: React.ReactNode
  back: React.ReactNode
}

export interface FlipCardsProps {
  cards: FlipCard[]
  className?: string
}

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const cardEnter = {
  initial: (dir: number) => ({
    x: dir > 0 ? 120 : -120,
    opacity: 0,
    scale: 0.92,
  }),
  animate: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 300, damping: 30 },
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -120 : 120,
    opacity: 0,
    scale: 0.92,
    transition: { duration: 0.2 },
  }),
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function FlipCards({ cards, className }: FlipCardsProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [direction, setDirection] = useState(0)

  /* Swipe / touch tracking */
  const touchStart = useRef<number | null>(null)

  const goTo = useCallback(
    (index: number, dir: number) => {
      if (index < 0 || index >= cards.length) return
      setDirection(dir)
      setIsFlipped(false)
      setCurrentIndex(index)
    },
    [cards.length],
  )

  const goPrev = useCallback(() => goTo(currentIndex - 1, -1), [currentIndex, goTo])
  const goNext = useCallback(() => goTo(currentIndex + 1, 1), [currentIndex, goTo])

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX
  }, [])

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (touchStart.current === null) return
      const diff = e.changedTouches[0].clientX - touchStart.current
      if (Math.abs(diff) > 60) {
        diff > 0 ? goPrev() : goNext()
      }
      touchStart.current = null
    },
    [goPrev, goNext],
  )

  const card = cards[currentIndex]
  if (!card) return null

  return (
    <div className={cn('flex flex-col items-center gap-5', className)}>
      {/* Card area */}
      <div
        className="relative w-full"
        style={{ perspective: '1000px' }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            initial={cardEnter.initial(direction)}
            animate={cardEnter.animate}
            exit={cardEnter.exit(direction)}
            className="w-full"
          >
            {/* Flip container */}
            <div
              role="button"
              tabIndex={0}
              aria-label={isFlipped ? 'Showing back of card. Click to flip.' : 'Showing front of card. Click to flip.'}
              onClick={() => setIsFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setIsFlipped((f) => !f)
                }
              }}
              className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500"
              style={{ perspective: '1000px' }}
            >
              <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative min-h-[220px] w-full"
              >
                {/* Front face */}
                <div
                  className={cn(
                    'absolute inset-0 flex items-center justify-center rounded-2xl border border-gray-200 bg-white p-6 shadow-md',
                    'text-center text-gray-900',
                    'dark:border-gray-800 dark:bg-surface-dark-subtle dark:text-gray-100',
                  )}
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div className="w-full">{card.front}</div>
                </div>

                {/* Back face */}
                <div
                  className={cn(
                    'absolute inset-0 flex items-center justify-center rounded-2xl border border-brand-200 bg-brand-50 p-6 shadow-md',
                    'text-center text-gray-800',
                    'dark:border-brand-800/40 dark:bg-brand-950/40 dark:text-gray-200',
                  )}
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                >
                  <div className="w-full">{card.back}</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Flip hint */}
      <p className="text-xs text-gray-400 dark:text-gray-600">
        Tap the card to flip it
      </p>

      {/* Navigation controls */}
      <div className="flex items-center gap-4">
        {/* Previous button */}
        <button
          onClick={goPrev}
          disabled={currentIndex === 0}
          aria-label="Previous card"
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-full border transition-colors',
            'border-gray-200 bg-white text-gray-600 hover:bg-gray-50',
            'disabled:opacity-40 disabled:cursor-not-allowed',
            'dark:border-gray-700 dark:bg-surface-dark-subtle dark:text-gray-400 dark:hover:bg-surface-dark',
          )}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M11 4L6 9l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Counter */}
        <span className="min-w-[80px] text-center text-sm font-medium text-gray-600 dark:text-gray-400">
          Card {currentIndex + 1} of {cards.length}
        </span>

        {/* Next button */}
        <button
          onClick={goNext}
          disabled={currentIndex === cards.length - 1}
          aria-label="Next card"
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-full border transition-colors',
            'border-gray-200 bg-white text-gray-600 hover:bg-gray-50',
            'disabled:opacity-40 disabled:cursor-not-allowed',
            'dark:border-gray-700 dark:bg-surface-dark-subtle dark:text-gray-400 dark:hover:bg-surface-dark',
          )}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M7 4l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}
