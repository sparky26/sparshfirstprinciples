import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { staggerContainer, staggerItem } from '../../lib/animations'

interface VersusProps {
  leftLabel: string
  rightLabel: string
  leftContent: React.ReactNode
  rightContent: React.ReactNode
  className?: string
}

export default function Versus({
  leftLabel,
  rightLabel,
  leftContent,
  rightContent,
  className,
}: VersusProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={cn('relative grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-stretch', className)}
    >
      {/* Left side */}
      <motion.div
        variants={staggerItem}
        className={cn(
          'rounded-xl border border-brand-200 dark:border-brand-800',
          'bg-brand-50/50 dark:bg-brand-950/50 p-5',
        )}
      >
        <h4 className="font-semibold text-sm text-brand-700 dark:text-brand-300 mb-3">
          {leftLabel}
        </h4>
        <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
          {leftContent}
        </div>
      </motion.div>

      {/* Center divider */}
      <div className="hidden md:flex flex-col items-center justify-center">
        <div className="w-px flex-1 bg-gray-200 dark:bg-gray-700" />
        <span
          className={cn(
            'my-2 flex h-10 w-10 items-center justify-center rounded-full',
            'bg-brand-500 text-white text-xs font-bold shadow-glass',
          )}
        >
          VS
        </span>
        <div className="w-px flex-1 bg-gray-200 dark:bg-gray-700" />
      </div>

      {/* Mobile divider */}
      <div className="flex md:hidden items-center justify-center gap-3">
        <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
        <span
          className={cn(
            'flex h-8 w-8 items-center justify-center rounded-full',
            'bg-brand-500 text-white text-[10px] font-bold shadow-glass',
          )}
        >
          VS
        </span>
        <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
      </div>

      {/* Right side */}
      <motion.div
        variants={staggerItem}
        className={cn(
          'rounded-xl border border-teal-500/20 dark:border-teal-700/40',
          'bg-teal-100/50 dark:bg-teal-700/10 p-5',
        )}
      >
        <h4 className="font-semibold text-sm text-teal-700 dark:text-teal-400 mb-3">
          {rightLabel}
        </h4>
        <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
          {rightContent}
        </div>
      </motion.div>
    </motion.div>
  )
}
