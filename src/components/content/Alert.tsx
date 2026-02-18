import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { staggerItem } from '../../lib/animations'

interface AlertProps {
  variant: 'danger' | 'warning' | 'success' | 'info'
  icon?: string
  title?: string
  children: React.ReactNode
  className?: string
}

const variantStyles: Record<AlertProps['variant'], { container: string; border: string; icon: string; title: string }> = {
  danger: {
    container: 'bg-danger-light dark:bg-danger/10',
    border: 'border-l-danger',
    icon: 'text-danger',
    title: 'text-danger dark:text-red-400',
  },
  warning: {
    container: 'bg-warning-light dark:bg-warning/10',
    border: 'border-l-warning',
    icon: 'text-warning',
    title: 'text-warning dark:text-orange-400',
  },
  success: {
    container: 'bg-success-light dark:bg-success/10',
    border: 'border-l-success',
    icon: 'text-success',
    title: 'text-success dark:text-green-400',
  },
  info: {
    container: 'bg-info-light dark:bg-info/10',
    border: 'border-l-info',
    icon: 'text-info',
    title: 'text-info dark:text-teal-400',
  },
}

export default function Alert({ variant, icon, title, children, className }: AlertProps) {
  const styles = variantStyles[variant]

  return (
    <motion.div
      variants={staggerItem}
      initial="hidden"
      animate="visible"
      role="alert"
      className={cn(
        'rounded-lg border-l-4 p-4',
        styles.container,
        styles.border,
        className,
      )}
    >
      <div className="flex gap-3">
        {icon && (
          <span className={cn('flex-shrink-0 text-lg', styles.icon)} aria-hidden="true">
            {icon}
          </span>
        )}
        <div className="flex-1 min-w-0">
          {title && (
            <h4 className={cn('font-semibold text-sm mb-1', styles.title)}>
              {title}
            </h4>
          )}
          <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
