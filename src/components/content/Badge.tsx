import { cn } from '../../lib/cn'

interface BadgeProps {
  variant?: 'purple' | 'teal' | 'orange' | 'success' | 'danger' | 'info' | 'default'
  children: React.ReactNode
  className?: string
}

const variantStyles: Record<NonNullable<BadgeProps['variant']>, string> = {
  purple:
    'bg-brand-100 text-brand-700 dark:bg-brand-900/50 dark:text-brand-300',
  teal:
    'bg-teal-100 text-teal-700 dark:bg-teal-700/20 dark:text-teal-500',
  orange:
    'bg-warning-light text-orange-700 dark:bg-warning/10 dark:text-orange-400',
  success:
    'bg-success-light text-green-700 dark:bg-success/10 dark:text-green-400',
  danger:
    'bg-danger-light text-red-700 dark:bg-danger/10 dark:text-red-400',
  info:
    'bg-info-light text-info dark:bg-info/10 dark:text-teal-400',
  default:
    'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
}

export default function Badge({
  variant = 'default',
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5',
        'text-xs font-medium leading-5',
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
