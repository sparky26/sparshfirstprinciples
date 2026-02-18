import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/cn'
import { staggerContainer, staggerItem } from '../../lib/animations'

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface TreeChoice {
  label: string
  next: string
}

export interface TreeStep {
  id: string
  question?: string
  choices?: TreeChoice[]
  result?: boolean
  message?: string
}

export interface DecisionTreeProps {
  id: string
  steps: TreeStep[]
  className?: string
}

/* ------------------------------------------------------------------ */
/*  Step transition animation                                          */
/* ------------------------------------------------------------------ */

const stepVariants = {
  enter: { opacity: 0, x: 40, scale: 0.97 },
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 300, damping: 30 },
  },
  exit: {
    opacity: 0,
    x: -40,
    scale: 0.97,
    transition: { duration: 0.2 },
  },
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function DecisionTree({
  id: _id,
  steps,
  className,
}: DecisionTreeProps) {
  const [currentStepId, setCurrentStepId] = useState(steps[0]?.id ?? '')
  const [history, setHistory] = useState<string[]>([steps[0]?.id ?? ''])

  const stepsMap = new Map(steps.map((s) => [s.id, s]))
  const currentStep = stepsMap.get(currentStepId)

  const navigateTo = useCallback(
    (nextId: string) => {
      setCurrentStepId(nextId)
      setHistory((prev) => [...prev, nextId])
    },
    [],
  )

  const goBack = useCallback(
    (targetId: string) => {
      const index = history.indexOf(targetId)
      if (index === -1) return
      setCurrentStepId(targetId)
      setHistory((prev) => prev.slice(0, index + 1))
    },
    [history],
  )

  const startOver = useCallback(() => {
    const firstId = steps[0]?.id ?? ''
    setCurrentStepId(firstId)
    setHistory([firstId])
  }, [steps])

  if (!currentStep) return null

  const isResult = currentStep.result !== undefined

  return (
    <div
      className={cn(
        'rounded-2xl border border-gray-200 bg-white p-6 shadow-sm',
        'dark:border-gray-800 dark:bg-surface-dark-subtle',
        className,
      )}
    >
      {/* Breadcrumb trail */}
      {history.length > 1 && (
        <nav className="mb-5 flex flex-wrap items-center gap-1 text-xs" aria-label="Decision path">
          {history.map((stepId, idx) => {
            const step = stepsMap.get(stepId)
            const isLast = idx === history.length - 1
            const label =
              step?.question
                ? step.question.length > 35
                  ? step.question.slice(0, 35) + '...'
                  : step.question
                : step?.message
                  ? 'Result'
                  : stepId

            return (
              <span key={`${stepId}-${idx}`} className="flex items-center gap-1">
                {idx > 0 && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-gray-400 dark:text-gray-600" aria-hidden="true">
                    <path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
                {isLast ? (
                  <span className="font-medium text-brand-600 dark:text-brand-400">
                    {label}
                  </span>
                ) : (
                  <button
                    onClick={() => goBack(stepId)}
                    className={cn(
                      'rounded px-1.5 py-0.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800',
                      'dark:text-gray-500 dark:hover:bg-gray-800 dark:hover:text-gray-300',
                    )}
                  >
                    {label}
                  </button>
                )}
              </span>
            )
          })}
        </nav>
      )}

      {/* Current step */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStepId}
          variants={stepVariants}
          initial="enter"
          animate="center"
          exit="exit"
        >
          {/* Question step */}
          {!isResult && currentStep.question && (
            <div>
              <p className="mb-5 text-lg font-semibold text-gray-900 dark:text-gray-100">
                {currentStep.question}
              </p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-3"
              >
                {currentStep.choices?.map((choice) => (
                  <motion.button
                    key={choice.next}
                    variants={staggerItem}
                    onClick={() => navigateTo(choice.next)}
                    className={cn(
                      'w-full rounded-xl border-2 border-gray-200 bg-white px-5 py-3.5 text-left text-sm font-medium text-gray-800',
                      'transition-colors hover:border-brand-400 hover:bg-brand-50',
                      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
                      'dark:border-gray-700 dark:bg-surface-dark-subtle dark:text-gray-200',
                      'dark:hover:border-brand-500 dark:hover:bg-brand-950/40',
                    )}
                  >
                    {choice.label}
                  </motion.button>
                ))}
              </motion.div>
            </div>
          )}

          {/* Result step */}
          {isResult && (
            <div
              className={cn(
                'rounded-xl border-2 p-6',
                currentStep.result
                  ? 'border-success/40 bg-success-light dark:bg-success/10 dark:border-success/30'
                  : 'border-danger/40 bg-danger-light dark:bg-danger/10 dark:border-danger/30',
              )}
            >
              {/* Result icon */}
              <div className="mb-3 flex items-center gap-2">
                {currentStep.result ? (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-success/20 text-success">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M5 10l3.5 3.5L15 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                ) : (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-danger/20 text-danger">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M6 6l8 8M14 6l-8 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  </span>
                )}
                <span
                  className={cn(
                    'text-sm font-bold',
                    currentStep.result
                      ? 'text-success dark:text-success'
                      : 'text-danger dark:text-danger',
                  )}
                >
                  {currentStep.result ? 'Recommended' : 'Not Recommended'}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-gray-800 dark:text-gray-200">
                {currentStep.message}
              </p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Start Over button */}
      {history.length > 1 && (
        <button
          onClick={startOver}
          className={cn(
            'mt-5 inline-flex items-center gap-2 rounded-lg border-2 px-4 py-2 text-sm font-medium transition-colors',
            'border-brand-700 text-brand-700 hover:bg-brand-50',
            'dark:border-brand-400 dark:text-brand-300 dark:hover:bg-brand-900/30',
          )}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 8a6 6 0 1011.46-2.46" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M8 2H13.5V2L14 2V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Start Over
        </button>
      )}
    </div>
  )
}
