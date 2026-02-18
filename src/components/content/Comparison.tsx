import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { staggerContainer, staggerItem } from '../../lib/animations'

interface ComparisonProps {
  doTitle?: string
  dontTitle?: string
  doContent: React.ReactNode
  dontContent: React.ReactNode
  className?: string
}

export default function Comparison({
  doTitle = 'Do',
  dontTitle = "Don't",
  doContent,
  dontContent,
  className,
}: ComparisonProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={cn('grid grid-cols-1 md:grid-cols-2 gap-4', className)}
    >
      {/* Do side */}
      <motion.div
        variants={staggerItem}
        className={cn(
          'rounded-xl overflow-hidden border',
          'border-green-200 dark:border-green-800',
        )}
      >
        <div className="flex items-center gap-2 px-4 py-2.5 bg-green-500 dark:bg-green-700">
          <span className="text-white text-sm" aria-hidden="true">&#10003;</span>
          <span className="font-semibold text-sm text-white">{doTitle}</span>
        </div>
        <div className="p-4 bg-success-light dark:bg-green-900/20 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
          {doContent}
        </div>
      </motion.div>

      {/* Don't side */}
      <motion.div
        variants={staggerItem}
        className={cn(
          'rounded-xl overflow-hidden border',
          'border-red-200 dark:border-red-800',
        )}
      >
        <div className="flex items-center gap-2 px-4 py-2.5 bg-danger dark:bg-red-700">
          <span className="text-white text-sm" aria-hidden="true">&#10007;</span>
          <span className="font-semibold text-sm text-white">{dontTitle}</span>
        </div>
        <div className="p-4 bg-danger-light dark:bg-red-900/20 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
          {dontContent}
        </div>
      </motion.div>
    </motion.div>
  )
}
