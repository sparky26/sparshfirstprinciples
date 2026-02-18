import { cn } from '../../lib/cn'

interface MatrixProps {
  headers: string[]
  rows: (string | React.ReactNode)[][]
  className?: string
}

export default function Matrix({ headers, rows, className }: MatrixProps) {
  return (
    <div
      className={cn(
        'overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800',
        className,
      )}
    >
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-brand-50 dark:bg-brand-950">
            {headers.map((header, index) => (
              <th
                key={index}
                className={cn(
                  'px-4 py-3 text-left font-semibold text-brand-700 dark:text-brand-300',
                  'border-b border-gray-200 dark:border-gray-700',
                  index !== headers.length - 1 && 'border-r border-gray-200 dark:border-gray-700',
                )}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className={cn(
                'transition-colors hover:bg-brand-50/50 dark:hover:bg-brand-950/30',
                rowIndex % 2 === 1
                  ? 'bg-surface-subtle dark:bg-surface-dark-subtle'
                  : 'bg-white dark:bg-surface-dark',
              )}
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={cn(
                    'px-4 py-3 text-gray-700 dark:text-gray-300',
                    'border-b border-gray-100 dark:border-gray-800',
                    cellIndex !== row.length - 1 && 'border-r border-gray-100 dark:border-gray-800',
                  )}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
