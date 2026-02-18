import { cn } from '../../lib/cn'

interface GradientHeadingProps {
  children: React.ReactNode
  as?: 'h1' | 'h2' | 'h3'
  className?: string
}

export function GradientHeading({ children, as: Tag = 'h1', className }: GradientHeadingProps) {
  return (
    <Tag className={cn(
      'bg-gradient-to-r from-brand-700 via-brand-500 to-teal-500 bg-clip-text text-transparent',
      'dark:from-brand-300 dark:via-brand-400 dark:to-teal-500',
      Tag === 'h1' && 'text-3xl sm:text-4xl font-bold tracking-tight',
      Tag === 'h2' && 'text-2xl sm:text-3xl font-bold tracking-tight',
      Tag === 'h3' && 'text-xl sm:text-2xl font-semibold',
      className,
    )}>
      {children}
    </Tag>
  )
}
