import { DarkModeToggle } from '../ui/DarkModeToggle'
import { useProgress } from '../../context/ProgressContext'

interface HeaderProps {
  onMenuToggle: () => void
}

export function Header({ onMenuToggle }: HeaderProps) {
  const { completionPercent } = useProgress()

  return (
    <header className="sticky top-0 z-[100] flex items-center justify-between px-4 h-header border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-lg">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 -ml-2 rounded-lg text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
          aria-label="Toggle navigation"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-700 to-brand-500 flex items-center justify-center">
            <span className="text-white text-xs font-bold">FP</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-sm font-semibold text-gray-900 dark:text-gray-100 leading-tight">First Principles</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">AI in Audit</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500 dark:text-gray-400 hidden sm:inline">
          {completionPercent}% complete
        </span>
        <DarkModeToggle />
      </div>
    </header>
  )
}
