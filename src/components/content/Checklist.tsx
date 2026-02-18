import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { staggerContainer, staggerItem } from '../../lib/animations'

interface ChecklistItem {
  text: string
  checked?: boolean
}

interface ChecklistProps {
  items: ChecklistItem[]
  interactive?: boolean
  className?: string
}

export default function Checklist({
  items: initialItems,
  interactive = false,
  className,
}: ChecklistProps) {
  const [items, setItems] = useState<ChecklistItem[]>(initialItems)

  const toggleItem = (index: number) => {
    if (!interactive) return
    setItems((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, checked: !item.checked } : item,
      ),
    )
  }

  return (
    <motion.ul
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={cn('space-y-2', className)}
      role="list"
    >
      {items.map((item, index) => {
        const isChecked = item.checked ?? false

        return (
          <motion.li
            key={index}
            variants={staggerItem}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
              'border border-transparent',
              interactive && 'cursor-pointer hover:bg-brand-50/50 dark:hover:bg-brand-950/30',
              isChecked
                ? 'bg-brand-50/30 dark:bg-brand-950/20'
                : 'bg-white dark:bg-surface-dark-subtle',
            )}
            onClick={() => toggleItem(index)}
            role={interactive ? 'checkbox' : 'listitem'}
            aria-checked={interactive ? isChecked : undefined}
            tabIndex={interactive ? 0 : undefined}
            onKeyDown={
              interactive
                ? (e) => {
                    if (e.key === ' ' || e.key === 'Enter') {
                      e.preventDefault()
                      toggleItem(index)
                    }
                  }
                : undefined
            }
          >
            {/* Checkbox indicator */}
            <span
              className={cn(
                'flex h-5 w-5 flex-shrink-0 items-center justify-center rounded',
                'border-2 transition-colors',
                isChecked
                  ? 'bg-brand-500 border-brand-500 dark:bg-brand-400 dark:border-brand-400'
                  : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-surface-dark',
              )}
              aria-hidden="true"
            >
              {isChecked && (
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  className="text-white"
                >
                  <path
                    d="M2.5 6l2.5 2.5 4.5-5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </span>

            {/* Label text */}
            <span
              className={cn(
                'transition-colors',
                isChecked
                  ? 'text-gray-500 dark:text-gray-400 line-through'
                  : 'text-gray-800 dark:text-gray-200',
              )}
            >
              {item.text}
            </span>
          </motion.li>
        )
      })}
    </motion.ul>
  )
}
