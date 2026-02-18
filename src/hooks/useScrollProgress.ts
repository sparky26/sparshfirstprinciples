import { useState, useEffect } from 'react'

export function useScrollProgress(containerRef?: React.RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    function handleScroll() {
      const target = containerRef?.current
      if (target) {
        const scrollTop = target.scrollTop
        const scrollHeight = target.scrollHeight - target.clientHeight
        setProgress(scrollHeight > 0 ? scrollTop / scrollHeight : 0)
      } else {
        const scrollTop = window.scrollY || document.documentElement.scrollTop
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
        setProgress(scrollHeight > 0 ? scrollTop / scrollHeight : 0)
      }
    }

    const scrollTarget = containerRef?.current ?? window
    scrollTarget.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => scrollTarget.removeEventListener('scroll', handleScroll)
  }, [containerRef])

  return progress
}
