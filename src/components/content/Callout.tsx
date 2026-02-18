import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { staggerItem } from '../../lib/animations'

interface CalloutProps {
  label: string
  children: React.ReactNode
  className?: string
}

export default function Callout({ label, children, className }: CalloutProps) {
  return (
    <motion.div
      variants={staggerItem}
      initial="hidden"
      animate="visible"
      className={cn(
        'relative rounded-xl border border-brand-200 dark:border-brand-800',
        'bg-brand-50/50 dark:bg-brand-950/50 p-5 pt-7',
        className,
      )}
    >
      <span
        className={cn(
          'absolute -top-3 left-4 inline-block rounded-full px-3 py-0.5',
          'bg-brand-500 text-white text-xs font-semibold tracking-wide',
          'shadow-card-sm',
        )}
      >
        {label}
      </span>
      <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        {children}
      </div>
    </motion.div>
  )
}
