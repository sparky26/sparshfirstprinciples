import { useState, useRef, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/cn'
import {
  correctPulse,
  incorrectShake,
  staggerContainer,
  staggerItem,
} from '../../lib/animations'
import { useProgress } from '../../context/ProgressContext'
import { Confetti, type ConfettiHandle } from '../ui/Confetti'

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface QuizOption {
  text: string
  correct: boolean
}

export interface QuizProps {
  id: string
  question: string
  options: QuizOption[]
  correctFeedback: string
  incorrectFeedback: string
  className?: string
}

/* ------------------------------------------------------------------ */
/*  Persisted state stored alongside the boolean in ProgressContext     */
/* ------------------------------------------------------------------ */

interface QuizState {
  selectedIndex: number
  correct: boolean
  timestamp: number
}

const STORAGE_PREFIX = 'quiz-detail:'

function saveQuizDetail(id: string, state: QuizState) {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${id}`, JSON.stringify(state))
  } catch {
    /* quota exceeded – silently ignore */
  }
}

function loadQuizDetail(id: string): QuizState | null {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${id}`)
    return raw ? (JSON.parse(raw) as QuizState) : null
  } catch {
    return null
  }
}

/* ------------------------------------------------------------------ */
/*  Feedback slide-down animation                                      */
/* ------------------------------------------------------------------ */

const feedbackVariants = {
  hidden: { opacity: 0, height: 0, marginTop: 0 },
  visible: {
    opacity: 1,
    height: 'auto',
    marginTop: 12,
    transition: { duration: 0.35, ease: 'easeOut' as const },
  },
  exit: {
    opacity: 0,
    height: 0,
    marginTop: 0,
    transition: { duration: 0.2 },
  },
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function Quiz({
  id,
  question,
  options,
  correctFeedback,
  incorrectFeedback,
  className,
}: QuizProps) {
  const { saveQuizResult, getQuizResult } = useProgress()
  const confettiRef = useRef<ConfettiHandle>(null)

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [answered, setAnswered] = useState(false)

  /* Restore previously-answered state on mount */
  useEffect(() => {
    const saved = loadQuizDetail(id)
    if (saved !== null) {
      setSelectedIndex(saved.selectedIndex)
      setIsCorrect(saved.correct)
      setAnswered(true)
    } else {
      // Also check the simpler boolean store
      const simple = getQuizResult(id)
      if (simple !== null) {
        setIsCorrect(simple)
        setAnswered(true)
      }
    }
  }, [id, getQuizResult])

  /* Handle option selection */
  const handleSelect = useCallback(
    (index: number) => {
      if (answered) return

      const correct = options[index].correct
      setSelectedIndex(index)
      setIsCorrect(correct)
      setAnswered(true)

      // Persist
      const state: QuizState = {
        selectedIndex: index,
        correct,
        timestamp: Date.now(),
      }
      saveQuizResult(id, correct)
      saveQuizDetail(id, state)

      // Fire confetti on correct answer
      if (correct) {
        confettiRef.current?.fire()
      }
    },
    [answered, options, id, saveQuizResult],
  )

  /* Helper: determine button style for a given option index */
  const optionClasses = (index: number) => {
    if (!answered) {
      return cn(
        'border-2 border-gray-200 bg-white text-gray-800',
        'hover:border-brand-400 hover:bg-brand-50',
        'dark:border-gray-700 dark:bg-surface-dark-subtle dark:text-gray-200',
        'dark:hover:border-brand-500 dark:hover:bg-brand-950/40',
      )
    }

    if (index === selectedIndex) {
      return isCorrect
        ? 'border-2 border-success bg-success-light text-gray-900 dark:bg-success/20 dark:border-success dark:text-gray-100'
        : 'border-2 border-danger bg-danger-light text-gray-900 dark:bg-danger/20 dark:border-danger dark:text-gray-100'
    }

    // Show the correct answer when user chose wrong
    if (!isCorrect && options[index].correct) {
      return 'border-2 border-success/50 bg-success-light/50 text-gray-600 dark:bg-success/10 dark:border-success/40 dark:text-gray-400'
    }

    return 'border-2 border-gray-200 bg-white/60 text-gray-400 dark:border-gray-700 dark:bg-surface-dark-subtle/50 dark:text-gray-600'
  }

  /* Determine which animate prop to use on select */
  const getAnimate = (index: number) => {
    if (!answered || index !== selectedIndex) return {}
    return isCorrect ? correctPulse : incorrectShake
  }

  return (
    <div
      className={cn(
        'relative rounded-2xl border border-gray-200 bg-white p-6 shadow-sm',
        'dark:border-gray-800 dark:bg-surface-dark-subtle',
        className,
      )}
    >
      {/* Confetti overlay */}
      <Confetti ref={confettiRef} />

      {/* Question */}
      <p className="mb-5 text-lg font-semibold text-gray-900 dark:text-gray-100">
        {question}
      </p>

      {/* Options */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-3"
      >
        {options.map((option, index) => (
          <motion.button
            key={index}
            variants={staggerItem}
            animate={getAnimate(index)}
            onClick={() => handleSelect(index)}
            disabled={answered}
            className={cn(
              'w-full rounded-xl px-5 py-3.5 text-left text-sm font-medium transition-colors',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
              'disabled:cursor-default',
              optionClasses(index),
            )}
          >
            <span className="flex items-center gap-3">
              <span
                className={cn(
                  'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                  !answered && 'bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300',
                  answered && index === selectedIndex && isCorrect && 'bg-success text-white',
                  answered && index === selectedIndex && !isCorrect && 'bg-danger text-white',
                  answered && index !== selectedIndex && 'bg-gray-100 text-gray-400 dark:bg-gray-800 dark:text-gray-600',
                )}
              >
                {String.fromCharCode(65 + index)}
              </span>
              <span>{option.text}</span>
            </span>
          </motion.button>
        ))}
      </motion.div>

      {/* Feedback */}
      <AnimatePresence>
        {answered && (
          <motion.div
            variants={feedbackVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              'overflow-hidden rounded-xl px-5 py-4 text-sm leading-relaxed',
              isCorrect
                ? 'border border-success/30 bg-success-light text-gray-800 dark:bg-success/10 dark:text-gray-200'
                : 'border border-danger/30 bg-danger-light text-gray-800 dark:bg-danger/10 dark:text-gray-200',
            )}
          >
            <span className="mr-2 font-semibold">
              {isCorrect ? 'Correct!' : 'Not quite.'}
            </span>
            {isCorrect ? correctFeedback : incorrectFeedback}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
