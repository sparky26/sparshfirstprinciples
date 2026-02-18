import { useState, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/cn'
import { staggerContainer, staggerItem } from '../../lib/animations'

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface SceneChoice {
  label: string
  next: string
}

export interface Scene {
  id: string
  narrative: string
  consequence?: {
    type: 'positive' | 'negative' | 'neutral'
    text: string
  }
  choices?: SceneChoice[]
  outcome?: React.ReactNode
}

export interface ScenarioProps {
  id: string
  scenes: Scene[]
  className?: string
}

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const sceneVariants = {
  enter: { opacity: 0, y: 20 },
  center: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' as const },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.2 },
  },
}

/* ------------------------------------------------------------------ */
/*  Consequence styling                                                */
/* ------------------------------------------------------------------ */

const consequenceStyles = {
  positive: {
    border: 'border-success/40',
    bg: 'bg-success-light dark:bg-success/10',
    icon: 'text-success',
    label: 'Positive Outcome',
  },
  negative: {
    border: 'border-danger/40',
    bg: 'bg-danger-light dark:bg-danger/10',
    icon: 'text-danger',
    label: 'Negative Outcome',
  },
  neutral: {
    border: 'border-warning/40',
    bg: 'bg-warning-light dark:bg-warning/10',
    icon: 'text-warning',
    label: 'Consequence',
  },
} as const

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function Scenario({
  id: _id,
  scenes,
  className,
}: ScenarioProps) {
  const [currentSceneId, setCurrentSceneId] = useState(scenes[0]?.id ?? '')
  const [visitedIds, setVisitedIds] = useState<string[]>([scenes[0]?.id ?? ''])

  const scenesMap = useMemo(
    () => new Map(scenes.map((s) => [s.id, s])),
    [scenes],
  )
  const currentScene = scenesMap.get(currentSceneId)

  const isTerminal = currentScene && !currentScene.choices?.length
  const showSummary = isTerminal && visitedIds.length > 1

  const navigateTo = useCallback(
    (nextId: string) => {
      setCurrentSceneId(nextId)
      setVisitedIds((prev) => [...prev, nextId])
    },
    [],
  )

  const startOver = useCallback(() => {
    const firstId = scenes[0]?.id ?? ''
    setCurrentSceneId(firstId)
    setVisitedIds([firstId])
  }, [scenes])

  if (!currentScene) return null

  return (
    <div
      className={cn(
        'rounded-2xl border border-gray-200 bg-white shadow-sm',
        'dark:border-gray-800 dark:bg-surface-dark-subtle',
        className,
      )}
    >
      <div className="flex flex-col lg:flex-row">
        {/* Timeline sidebar */}
        {visitedIds.length > 1 && (
          <aside
            className={cn(
              'shrink-0 border-b border-gray-200 p-4 lg:w-56 lg:border-b-0 lg:border-r',
              'dark:border-gray-800',
            )}
          >
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-500">
              Your Path
            </h4>
            <ol className="relative space-y-0">
              {visitedIds.map((sceneId, idx) => {
                const scene = scenesMap.get(sceneId)
                const isCurrent = sceneId === currentSceneId
                const consequence = scene?.consequence

                return (
                  <li key={`${sceneId}-${idx}`} className="relative flex gap-3 pb-4 last:pb-0">
                    {/* Connecting line */}
                    {idx < visitedIds.length - 1 && (
                      <span
                        className="absolute left-[9px] top-5 h-full w-0.5 bg-gray-200 dark:bg-gray-700"
                        aria-hidden="true"
                      />
                    )}

                    {/* Dot */}
                    <span
                      className={cn(
                        'relative z-10 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold',
                        isCurrent
                          ? 'bg-brand-600 text-white dark:bg-brand-500'
                          : consequence?.type === 'positive'
                            ? 'bg-success/20 text-success'
                            : consequence?.type === 'negative'
                              ? 'bg-danger/20 text-danger'
                              : 'bg-gray-200 text-gray-500 dark:bg-gray-700 dark:text-gray-400',
                      )}
                    >
                      {idx + 1}
                    </span>

                    {/* Label */}
                    <span
                      className={cn(
                        'text-xs leading-snug',
                        isCurrent
                          ? 'font-medium text-brand-700 dark:text-brand-300'
                          : 'text-gray-500 dark:text-gray-500',
                      )}
                    >
                      {scene?.narrative
                        ? scene.narrative.length > 50
                          ? scene.narrative.slice(0, 50) + '...'
                          : scene.narrative
                        : sceneId}
                    </span>
                  </li>
                )
              })}
            </ol>
          </aside>
        )}

        {/* Main content area */}
        <div className="flex-1 p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSceneId}
              variants={sceneVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              {/* Narrative text */}
              <p className="mb-4 text-sm leading-relaxed text-gray-800 dark:text-gray-200">
                {currentScene.narrative}
              </p>

              {/* Consequence box */}
              {currentScene.consequence && (
                <div
                  className={cn(
                    'mb-5 rounded-xl border-2 p-4',
                    consequenceStyles[currentScene.consequence.type].border,
                    consequenceStyles[currentScene.consequence.type].bg,
                  )}
                >
                  <div className="mb-1.5 flex items-center gap-2">
                    {/* Consequence icon */}
                    <span className={consequenceStyles[currentScene.consequence.type].icon}>
                      {currentScene.consequence.type === 'positive' && (
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path d="M4 8l3 3 5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                      {currentScene.consequence.type === 'negative' && (
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      )}
                      {currentScene.consequence.type === 'neutral' && (
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" />
                          <path d="M8 5v3M8 10v1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      )}
                    </span>
                    <span
                      className={cn(
                        'text-xs font-semibold uppercase tracking-wider',
                        consequenceStyles[currentScene.consequence.type].icon,
                      )}
                    >
                      {consequenceStyles[currentScene.consequence.type].label}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                    {currentScene.consequence.text}
                  </p>
                </div>
              )}

              {/* Choice buttons */}
              {currentScene.choices && currentScene.choices.length > 0 && (
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className="flex flex-col gap-3"
                >
                  {currentScene.choices.map((choice) => (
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
              )}

              {/* Terminal outcome card */}
              {isTerminal && (
                <div
                  className={cn(
                    'rounded-xl border-2 border-brand-200 bg-brand-50/60 p-5',
                    'dark:border-brand-800/40 dark:bg-brand-950/30',
                  )}
                >
                  <h4 className="mb-2 text-sm font-bold text-brand-700 dark:text-brand-300">
                    Outcome
                  </h4>
                  <div className="text-sm leading-relaxed text-gray-800 dark:text-gray-200">
                    {currentScene.outcome}
                  </div>
                </div>
              )}

              {/* Summary at end */}
              {showSummary && (
                <div className="mt-5">
                  <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-500">
                    Journey Summary
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {visitedIds.map((sceneId, idx) => {
                      const scene = scenesMap.get(sceneId)
                      const consequence = scene?.consequence

                      return (
                        <span
                          key={`summary-${sceneId}-${idx}`}
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium',
                            consequence?.type === 'positive'
                              ? 'bg-success-light text-success dark:bg-success/10'
                              : consequence?.type === 'negative'
                                ? 'bg-danger-light text-danger dark:bg-danger/10'
                                : consequence?.type === 'neutral'
                                  ? 'bg-warning-light text-warning dark:bg-warning/10'
                                  : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
                          )}
                        >
                          Step {idx + 1}
                        </span>
                      )
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Start Over button */}
          {visitedIds.length > 1 && (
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
      </div>
    </div>
  )
}
