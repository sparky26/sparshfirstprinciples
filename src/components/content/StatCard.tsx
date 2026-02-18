import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { staggerItem } from '../../lib/animations'

interface StatCardProps {
  value: string
  label: string
  className?: string
}

export default function StatCard({ value, label, className }: StatCardProps) {
  return (
    <motion.div
      variants={staggerItem}
      initial="hidden"
      animate="visible"
      className={cn(
        'flex flex-col items-center justify-center rounded-xl p-6',
        'bg-gradient-to-br from-brand-50 to-white dark:from-brand-950 dark:to-surface-dark-subtle',
        'border border-brand-200 dark:border-brand-800',
        'text-center',
        className,
      )}
    >
      <span className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-brand-700 via-brand-500 to-teal-500 bg-clip-text text-transparent dark:from-brand-300 dark:via-brand-400 dark:to-teal-500">
        {value}
      </span>
      <span className="mt-2 text-sm font-medium text-gray-600 dark:text-gray-400">
        {label}
      </span>
    </motion.div>
  )
}
