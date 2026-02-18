import { useState, useCallback, useRef, useMemo } from 'react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/cn'
import { fadeIn } from '../../lib/animations'
import { Confetti, type ConfettiHandle } from '../ui/Confetti'

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface DragSortItem {
  id: string
  text: string
  correctPosition: number
}

export interface DragSortProps {
  id: string
  items: DragSortItem[]
  className?: string
}

/* ------------------------------------------------------------------ */
/*  Sortable Item                                                      */
/* ------------------------------------------------------------------ */

interface SortableItemProps {
  item: DragSortItem
  status: 'idle' | 'correct' | 'incorrect'
}

function SortableItem({ item, status }: SortableItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : undefined,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'flex items-center gap-3 rounded-xl border-2 px-5 py-3.5 text-sm font-medium transition-colors',
        'select-none',
        isDragging && 'shadow-lg opacity-90',
        status === 'idle' && [
          'border-gray-200 bg-white text-gray-800 cursor-grab active:cursor-grabbing',
          'hover:border-brand-300 hover:shadow-sm',
          'dark:border-gray-700 dark:bg-surface-dark-subtle dark:text-gray-200',
          'dark:hover:border-brand-600',
        ],
        status === 'correct' && [
          'border-success bg-success-light text-gray-900',
          'dark:bg-success/20 dark:border-success dark:text-gray-100',
        ],
        status === 'incorrect' && [
          'border-danger bg-danger-light text-gray-900',
          'dark:bg-danger/20 dark:border-danger dark:text-gray-100',
        ],
      )}
      {...attributes}
      {...listeners}
    >
      {/* Grip handle */}
      <span className="shrink-0 text-gray-400 dark:text-gray-600" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <circle cx="5" cy="3" r="1.5" />
          <circle cx="11" cy="3" r="1.5" />
          <circle cx="5" cy="8" r="1.5" />
          <circle cx="11" cy="8" r="1.5" />
          <circle cx="5" cy="13" r="1.5" />
          <circle cx="11" cy="13" r="1.5" />
        </svg>
      </span>
      <span>{item.text}</span>

      {/* Status indicator */}
      {status === 'correct' && (
        <span className="ml-auto text-success">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M4 9l3.5 3.5L14 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      )}
      {status === 'incorrect' && (
        <span className="ml-auto text-danger">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M5 5l8 8M13 5l-8 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </span>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */

function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export default function DragSort({ id: _id, items: initialItems, className }: DragSortProps) {
  const [items, setItems] = useState<DragSortItem[]>(() => shuffleArray(initialItems))
  const [results, setResults] = useState<Map<string, 'correct' | 'incorrect'>>(new Map())
  const [score, setScore] = useState<{ correct: number; total: number } | null>(null)
  const confettiRef = useRef<ConfettiHandle>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const itemIds = useMemo(() => items.map((item) => item.id), [items])

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event
      if (!over || active.id === over.id) return

      setItems((prev) => {
        const oldIndex = prev.findIndex((i) => i.id === active.id)
        const newIndex = prev.findIndex((i) => i.id === over.id)
        return arrayMove(prev, oldIndex, newIndex)
      })

      // Clear results when reordering
      setResults(new Map())
      setScore(null)
    },
    [],
  )

  const checkOrder = useCallback(() => {
    const newResults = new Map<string, 'correct' | 'incorrect'>()
    let correctCount = 0

    items.forEach((item, index) => {
      const isCorrect = item.correctPosition === index + 1
      newResults.set(item.id, isCorrect ? 'correct' : 'incorrect')
      if (isCorrect) correctCount++
    })

    setResults(newResults)
    setScore({ correct: correctCount, total: items.length })

    if (correctCount === items.length) {
      confettiRef.current?.fire()
    }
  }, [items])

  const resetOrder = useCallback(() => {
    setItems(shuffleArray(initialItems))
    setResults(new Map())
    setScore(null)
  }, [initialItems])

  return (
    <div
      className={cn(
        'rounded-2xl border border-gray-200 bg-white p-6 shadow-sm',
        'dark:border-gray-800 dark:bg-surface-dark-subtle',
        className,
      )}
    >
      <Confetti ref={confettiRef} />

      {/* Sortable list */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={itemIds} strategy={verticalListSortingStrategy}>
          <div className="flex flex-col gap-2">
            {items.map((item) => (
              <SortableItem
                key={item.id}
                item={item}
                status={results.get(item.id) ?? 'idle'}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {/* Actions */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          onClick={checkOrder}
          className={cn(
            'inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium',
            'bg-brand-700 text-white transition-colors hover:bg-brand-600',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
            'dark:bg-brand-600 dark:hover:bg-brand-500',
          )}
        >
          Check Order
        </button>

        <button
          onClick={resetOrder}
          className={cn(
            'inline-flex items-center gap-2 rounded-lg border-2 px-5 py-2.5 text-sm font-medium transition-colors',
            'border-brand-700 text-brand-700 hover:bg-brand-50',
            'dark:border-brand-400 dark:text-brand-300 dark:hover:bg-brand-900/30',
          )}
        >
          Shuffle
        </button>
      </div>

      {/* Score */}
      <AnimatePresence>
        {score !== null && (
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className={cn(
              'mt-4 rounded-xl px-5 py-3.5 text-sm font-semibold',
              score.correct === score.total
                ? 'border border-success/30 bg-success-light text-success dark:bg-success/10'
                : score.correct >= score.total / 2
                  ? 'border border-warning/30 bg-warning-light text-warning dark:bg-warning/10'
                  : 'border border-danger/30 bg-danger-light text-danger dark:bg-danger/10',
            )}
          >
            {score.correct === score.total
              ? `Perfect! ${score.correct}/${score.total} correct!`
              : `${score.correct}/${score.total} correct. Keep trying!`}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
