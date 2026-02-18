import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { staggerContainer, staggerItem } from '../../lib/animations'

interface FlowStep {
  label: string
  description?: string
}

interface FlowProps {
  steps: FlowStep[]
  className?: string
}

export default function Flow({ steps, className }: FlowProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={cn('flex flex-wrap items-start justify-center gap-x-2 gap-y-3', className)}
    >
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1

        return (
          <motion.div
            key={index}
            variants={staggerItem}
            className="flex items-start gap-2"
          >
            {/* Step box */}
            <div
              className={cn(
                'flex flex-col items-center rounded-lg px-4 py-3 text-center',
                'bg-brand-50 dark:bg-brand-950 border border-brand-200 dark:border-brand-800',
                'min-w-[80px] sm:min-w-[100px] max-w-[160px]',
              )}
            >
              <span className="text-sm font-semibold text-brand-700 dark:text-brand-300">
                {step.label}
              </span>
              {step.description && (
                <span className="mt-1 text-xs text-gray-500 dark:text-gray-400 leading-snug">
                  {step.description}
                </span>
              )}
            </div>

            {/* Arrow connector */}
            {!isLast && (
              <div className="flex items-center self-center pt-0.5">
                <svg
                  width="24"
                  height="16"
                  viewBox="0 0 24 16"
                  fill="none"
                  className="text-brand-400 dark:text-brand-600 flex-shrink-0"
                >
                  <path
                    d="M0 8h20m0 0l-5-5m5 5l-5 5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            )}
          </motion.div>
        )
      })}
    </motion.div>
  )
}
