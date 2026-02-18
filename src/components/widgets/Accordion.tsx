import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/cn'
import { accordionPanel } from '../../lib/animations'

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface AccordionItem {
  id: string
  title: string
  content: React.ReactNode
}

export interface AccordionProps {
  items: AccordionItem[]
  allowMultiple?: boolean
  className?: string
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function Accordion({
  items,
  allowMultiple = false,
  className,
}: AccordionProps) {
  const [openIds, setOpenIds] = useState<Set<string>>(new Set())

  const toggle = useCallback(
    (id: string) => {
      setOpenIds((prev) => {
        const next = new Set(prev)
        if (next.has(id)) {
          next.delete(id)
        } else {
          if (!allowMultiple) {
            next.clear()
          }
          next.add(id)
        }
        return next
      })
    },
    [allowMultiple],
  )

  return (
    <div
      className={cn(
        'divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white',
        'dark:divide-gray-800 dark:border-gray-800 dark:bg-surface-dark-subtle',
        className,
      )}
    >
      {items.map((item) => {
        const isOpen = openIds.has(item.id)

        return (
          <div key={item.id}>
            {/* Trigger */}
            <button
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className={cn(
                'flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold',
                'text-gray-900 transition-colors hover:bg-brand-50/50',
                'focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-500',
                'dark:text-gray-100 dark:hover:bg-brand-950/30',
              )}
            >
              <span>{item.title}</span>

              {/* Chevron icon */}
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="shrink-0 text-brand-500 dark:text-brand-400"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M5 7.5L10 12.5L15 7.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.span>
            </button>

            {/* Panel */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key={`panel-${item.id}`}
                  variants={accordionPanel}
                  initial="closed"
                  animate="open"
                  exit="closed"
                >
                  <div className="px-6 pb-5 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
