import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { staggerContainer, staggerItem } from '../../lib/animations'

interface JourneyStep {
  marker: string
  title: string
  description: string
  status?: 'completed' | 'active' | 'pending'
}

interface JourneyMapProps {
  steps: JourneyStep[]
  className?: string
}

const statusStyles: Record<NonNullable<JourneyStep['status']>, { circle: string; line: string }> = {
  completed: {
    circle: 'bg-brand-500 text-white border-brand-500 dark:bg-brand-400 dark:border-brand-400',
    line: 'bg-brand-300 dark:bg-brand-600',
  },
  active: {
    circle: 'bg-teal-500 text-white border-teal-500 ring-4 ring-teal-500/20 dark:ring-teal-500/30',
    line: 'bg-brand-200 dark:bg-brand-700',
  },
  pending: {
    circle: 'bg-brand-100 dark:bg-brand-900/60 text-brand-500 dark:text-brand-400 border-brand-200 dark:border-brand-700',
    line: 'bg-brand-200 dark:bg-brand-700',
  },
}

export default function JourneyMap({ steps, className }: JourneyMapProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={cn('relative', className)}
    >
      {steps.map((step, index) => {
        const status = step.status ?? 'pending'
        const styles = statusStyles[status]
        const isLast = index === steps.length - 1

        return (
          <motion.div
            key={index}
            variants={staggerItem}
            className="relative flex gap-4 pb-8 last:pb-0"
          >
            {/* Vertical line + circle */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border-2',
                  'text-sm font-bold transition-colors',
                  styles.circle,
                )}
              >
                {step.marker}
              </div>
              {!isLast && (
                <div className={cn('w-0.5 flex-1 mt-1', styles.line)} />
              )}
            </div>

            {/* Content */}
            <div className="pt-1 pb-2 min-w-0">
              <h4 className="font-semibold text-sm text-gray-900 dark:text-gray-100">
                {step.title}
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                {step.description}
              </p>
            </div>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
