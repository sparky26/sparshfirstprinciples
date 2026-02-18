import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/cn'
import { chapters } from '../../lib/chapters'
import { useProgress } from '../../context/ProgressContext'
import { useNavigation } from '../../context/NavigationContext'
import { sidebarVariants } from '../../lib/animations'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { visited, completionPercent } = useProgress()
  const { currentChapterId, navigateTo } = useNavigation()

  const handleNav = (chapterId: string) => {
    navigateTo(chapterId)
    onClose()
  }

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-brand-200 uppercase tracking-wider">13 Chapters</span>
          <span className="text-xs text-brand-300">{completionPercent}%</span>
        </div>
        <div className="h-1.5 bg-brand-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-brand-400 to-teal-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${completionPercent}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Chapter list */}
      <nav className="flex-1 overflow-y-auto py-2 px-2">
        {chapters.map((ch) => {
          const isActive = ch.id === currentChapterId
          const isVisited = visited.includes(ch.id)

          return (
            <button
              key={ch.id}
              onClick={() => handleNav(ch.id)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm transition-all duration-200 group',
                isActive
                  ? 'bg-white/15 text-white'
                  : 'text-brand-200 hover:bg-white/8 hover:text-white',
              )}
            >
              <span className={cn(
                'flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium transition-colors',
                isActive
                  ? 'bg-white text-brand-900'
                  : isVisited
                    ? 'bg-brand-500 text-white'
                    : 'bg-brand-800 text-brand-400',
              )}>
                {isVisited && !isActive ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : ch.number}
              </span>
              <span className="truncate">{ch.title}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block fixed top-0 left-0 bottom-0 w-sidebar bg-brand-900 dark:bg-brand-950 text-white z-[100] overflow-hidden">
        {sidebarContent}
      </aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] lg:hidden"
              onClick={onClose}
            />
            <motion.aside
              variants={sidebarVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed top-0 left-0 bottom-0 w-[85vw] max-w-sidebar bg-brand-900/95 dark:bg-brand-950/95 backdrop-blur-xl text-white z-[200] lg:hidden"
            >
              <div className="flex items-center justify-end p-3">
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg text-brand-300 hover:bg-white/10 transition-colors"
                  aria-label="Close navigation"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
