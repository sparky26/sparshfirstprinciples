import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/cn'
import { fadeIn } from '../../lib/animations'
import { useProgress } from '../../context/ProgressContext'

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface FormField {
  type: 'text' | 'textarea' | 'select'
  label: string
  variable: string
  placeholder?: string
  options?: { value: string; label: string }[]
  rows?: number
}

export interface FormBuilderProps {
  id: string
  title: string
  fields: FormField[]
  template: string
  className?: string
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function FormBuilder({
  id,
  title,
  fields,
  template,
  className,
}: FormBuilderProps) {
  const { saveFormData, getFormData } = useProgress()
  const [values, setValues] = useState<Record<string, string>>({})
  const [output, setOutput] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const copyTimeout = useRef<ReturnType<typeof setTimeout>>(null)

  /* Restore saved values on mount */
  useEffect(() => {
    const saved = getFormData(id)
    if (saved) {
      setValues(saved)
    }
  }, [id, getFormData])

  /* Persist values on every change */
  const handleChange = useCallback(
    (variable: string, value: string) => {
      setValues((prev) => {
        const next = { ...prev, [variable]: value }
        saveFormData(id, next)
        return next
      })
    },
    [id, saveFormData],
  )

  /* Generate output by substituting {{variable}} tokens */
  const handleGenerate = useCallback(() => {
    let result = template
    for (const field of fields) {
      const value = values[field.variable]?.trim() || `[${field.label}]`
      result = result.replaceAll(`{{${field.variable}}}`, value)
    }
    setOutput(result)
  }, [template, fields, values])

  /* Copy to clipboard */
  const handleCopy = useCallback(async () => {
    if (!output) return
    try {
      await navigator.clipboard.writeText(output)
      setCopied(true)
      if (copyTimeout.current) clearTimeout(copyTimeout.current)
      copyTimeout.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard API not available */
    }
  }, [output])

  /* Shared input classes */
  const inputClasses = cn(
    'w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-800',
    'placeholder:text-gray-400 transition-colors',
    'focus:border-brand-400 focus:ring-2 focus:ring-brand-200 focus:outline-none',
    'dark:border-gray-700 dark:bg-surface-dark dark:text-gray-200',
    'dark:placeholder:text-gray-600 dark:focus:border-brand-500 dark:focus:ring-brand-900/40',
  )

  return (
    <div
      className={cn(
        'rounded-2xl border border-gray-200 bg-white p-6 shadow-sm',
        'dark:border-gray-800 dark:bg-surface-dark-subtle',
        className,
      )}
    >
      {/* Title */}
      <h3 className="mb-5 text-lg font-semibold text-gray-900 dark:text-gray-100">
        {title}
      </h3>

      {/* Form Fields */}
      <div className="flex flex-col gap-4">
        {fields.map((field) => (
          <div key={field.variable}>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
              {field.label}
            </label>

            {field.type === 'text' && (
              <input
                type="text"
                placeholder={field.placeholder}
                value={values[field.variable] ?? ''}
                onChange={(e) => handleChange(field.variable, e.target.value)}
                className={inputClasses}
              />
            )}

            {field.type === 'textarea' && (
              <textarea
                placeholder={field.placeholder}
                rows={field.rows ?? 3}
                value={values[field.variable] ?? ''}
                onChange={(e) => handleChange(field.variable, e.target.value)}
                className={cn(inputClasses, 'resize-y')}
              />
            )}

            {field.type === 'select' && (
              <select
                value={values[field.variable] ?? ''}
                onChange={(e) => handleChange(field.variable, e.target.value)}
                className={cn(inputClasses, 'cursor-pointer')}
              >
                <option value="">
                  {field.placeholder || 'Select an option...'}
                </option>
                {field.options?.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            )}
          </div>
        ))}
      </div>

      {/* Generate button */}
      <button
        onClick={handleGenerate}
        className={cn(
          'mt-5 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium',
          'bg-brand-700 text-white transition-colors hover:bg-brand-600',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
          'dark:bg-brand-600 dark:hover:bg-brand-500',
        )}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M8 1v14M1 8h14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        Generate
      </button>

      {/* Output preview */}
      <AnimatePresence>
        {output !== null && (
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className={cn(
              'mt-5 rounded-xl border border-brand-200 bg-brand-50/50 p-5',
              'dark:border-brand-800/40 dark:bg-brand-950/30',
            )}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                Generated Output
              </span>
              <button
                onClick={handleCopy}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
                  copied
                    ? 'bg-success/10 text-success'
                    : 'bg-white text-gray-600 hover:bg-gray-50 dark:bg-surface-dark dark:text-gray-400 dark:hover:bg-surface-dark-subtle',
                )}
              >
                {copied ? (
                  <>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M3 7l3 3 5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <rect x="4" y="4" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M10 4V2.5A1.5 1.5 0 008.5 1h-6A1.5 1.5 0 001 2.5v6A1.5 1.5 0 002.5 10H4" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                    Copy
                  </>
                )}
              </button>
            </div>
            <pre className="whitespace-pre-wrap text-sm leading-relaxed text-gray-800 dark:text-gray-200">
              {output}
            </pre>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
