import { createContext, useContext, useCallback, type ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { chapters } from '../lib/chapters'

interface ProgressContextValue {
  visited: string[]
  completionPercent: number
  markVisited: (chapterId: string) => void
  saveQuizResult: (quizId: string, correct: boolean) => void
  getQuizResult: (quizId: string) => boolean | null
  saveFormData: (formId: string, data: Record<string, string>) => void
  getFormData: (formId: string) => Record<string, string> | null
}

const ProgressContext = createContext<ProgressContextValue>({
  visited: [],
  completionPercent: 0,
  markVisited: () => {},
  saveQuizResult: () => {},
  getQuizResult: () => null,
  saveFormData: () => {},
  getFormData: () => null,
})

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useLocalStorage('fp-booklet-progress', { visited: [] as string[] })

  const markVisited = useCallback((chapterId: string) => {
    setState(prev => {
      if (prev.visited.includes(chapterId)) return prev
      return { ...prev, visited: [...prev.visited, chapterId] }
    })
  }, [setState])

  const completionPercent = Math.round((state.visited.length / chapters.length) * 100)

  const saveQuizResult = useCallback((quizId: string, correct: boolean) => {
    try { localStorage.setItem(`quiz:${quizId}`, JSON.stringify(correct)) } catch {}
  }, [])

  const getQuizResult = useCallback((quizId: string): boolean | null => {
    try {
      const val = localStorage.getItem(`quiz:${quizId}`)
      return val !== null ? JSON.parse(val) : null
    } catch { return null }
  }, [])

  const saveFormData = useCallback((formId: string, data: Record<string, string>) => {
    try { localStorage.setItem(`form:${formId}`, JSON.stringify(data)) } catch {}
  }, [])

  const getFormData = useCallback((formId: string): Record<string, string> | null => {
    try {
      const val = localStorage.getItem(`form:${formId}`)
      return val !== null ? JSON.parse(val) : null
    } catch { return null }
  }, [])

  return (
    <ProgressContext.Provider value={{
      visited: state.visited,
      completionPercent,
      markVisited,
      saveQuizResult,
      getQuizResult,
      saveFormData,
      getFormData,
    }}>
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  return useContext(ProgressContext)
}
