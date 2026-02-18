import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { cardHover, staggerItem } from '../../lib/animations'

interface CardProps {
  variant?: 'default' | 'bordered' | 'elevated' | 'purple' | 'teal'
  icon?: string
  title?: string
  children: React.ReactNode
  className?: string
}

const variantStyles: Record<NonNullable<CardProps['variant']>, string> = {
  default:
    'bg-white dark:bg-surface-dark-subtle border border-gray-200 dark:border-gray-800 shadow-card-sm',
  bordered:
    'bg-white dark:bg-surface-dark-subtle border-2 border-brand-200 dark:border-brand-800',
  elevated:
    'bg-white dark:bg-surface-dark-subtle shadow-card-lg dark:shadow-none border border-transparent dark:border-gray-800',
  purple:
    'bg-gradient-to-br from-brand-50 to-brand-100 dark:from-brand-950 dark:to-brand-900 border border-brand-200 dark:border-brand-800',
  teal:
    'bg-gradient-to-br from-teal-100 to-white dark:from-teal-700/20 dark:to-surface-dark-subtle border border-teal-500/20 dark:border-teal-700/40',
}

export default function Card({
  variant = 'default',
  icon,
  title,
  children,
  className,
}: CardProps) {
  return (
    <motion.div
      variants={staggerItem}
      initial="hidden"
      animate="visible"
      whileHover={cardHover}
      className={cn(
        'rounded-xl p-5 transition-colors',
        variantStyles[variant],
        className,
      )}
    >
      {(icon || title) && (
        <div className="flex items-center gap-2 mb-3">
          {icon && (
            <span className="text-xl flex-shrink-0" aria-hidden="true">
              {icon}
            </span>
          )}
          {title && (
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
              {title}
            </h3>
          )}
        </div>
      )}
      <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        {children}
      </div>
    </motion.div>
  )
}
