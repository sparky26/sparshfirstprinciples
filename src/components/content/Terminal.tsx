import { cn } from '../../lib/cn'

interface TerminalProps {
  title?: string
  children: React.ReactNode
  className?: string
}

export default function Terminal({ title = 'Terminal', children, className }: TerminalProps) {
  return (
    <div
      className={cn(
        'rounded-xl overflow-hidden shadow-card-lg',
        'bg-gray-900 dark:bg-surface-dark border border-gray-800',
        className,
      )}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-800 dark:bg-gray-900/80 border-b border-gray-700">
        {/* Traffic lights */}
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="flex-1 text-center text-xs text-gray-400 font-mono select-none">
          {title}
        </span>
        {/* Spacer to balance the dots — hidden on very small screens */}
        <div className="hidden sm:block w-[52px]" />
      </div>

      {/* Content body */}
      <div className="p-4 font-mono text-sm leading-relaxed text-green-400 overflow-x-auto">
        <pre className="whitespace-pre-wrap">{children}</pre>
      </div>
    </div>
  )
}
