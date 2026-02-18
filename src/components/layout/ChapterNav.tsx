import { motion } from 'framer-motion'
import { getAdjacentChapters } from '../../lib/chapters'
import { useNavigation } from '../../context/NavigationContext'

interface ChapterNavProps {
  chapterId: string
}

export function ChapterNav({ chapterId }: ChapterNavProps) {
  const { navigateTo } = useNavigation()
  const { prev, next } = getAdjacentChapters(chapterId)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 no-print"
    >
      {prev ? (
        <button
          onClick={() => navigateTo(prev.id)}
          className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors group min-w-0"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:-translate-x-1 transition-transform">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <div className="text-left">
            <div className="text-xs text-gray-400">Previous</div>
            <div className="font-medium truncate">{prev.title}</div>
          </div>
        </button>
      ) : <div />}

      {next ? (
        <button
          onClick={() => navigateTo(next.id)}
          className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors group text-right sm:ml-auto min-w-0"
        >
          <div>
            <div className="text-xs text-gray-400">Next</div>
            <div className="font-medium truncate">{next.title}</div>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:translate-x-1 transition-transform">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      ) : <div />}
    </motion.div>
  )
}
