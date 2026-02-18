import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { GradientHeading } from '../ui/GradientHeading'
import { fadeIn } from '../../lib/animations'

interface ChapterHeaderProps {
  pageNumber: number
  totalPages?: number
  title: string
  subtitle?: string
}

export default function ChapterHeader({
  pageNumber,
  totalPages = 13,
  title,
  subtitle,
}: ChapterHeaderProps) {
  return (
    <motion.header
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      className="mb-8"
    >
      {/* Page badge */}
      <div className="mb-4">
        <span
          className={cn(
            'inline-flex items-center rounded-full px-3 py-1',
            'text-xs font-semibold tracking-wide',
            'bg-brand-100 text-brand-700',
            'dark:bg-brand-900/50 dark:text-brand-300',
          )}
        >
          Page {pageNumber} of {totalPages}
        </span>
      </div>

      {/* Title */}
      <GradientHeading as="h1">{title}</GradientHeading>

      {/* Subtitle */}
      {subtitle && (
        <p className="mt-3 text-base text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}

      {/* Divider */}
      <div className="mt-6 h-px bg-gradient-to-r from-brand-300 via-brand-200 to-transparent dark:from-brand-700 dark:via-brand-800 dark:to-transparent" />
    </motion.header>
  )
}
