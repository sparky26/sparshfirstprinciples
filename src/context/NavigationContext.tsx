import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { chapters } from '../lib/chapters'

interface NavigationContextValue {
  direction: number
  navigateTo: (chapterId: string) => void
  goNext: () => void
  goPrev: () => void
  currentChapterId: string | null
  setCurrentChapterId: (id: string) => void
}

const NavigationContext = createContext<NavigationContextValue>({
  direction: 1,
  navigateTo: () => {},
  goNext: () => {},
  goPrev: () => {},
  currentChapterId: null,
  setCurrentChapterId: () => {},
})

export function NavigationProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const [direction, setDirection] = useState(1)
  const [currentChapterId, setCurrentChapterId] = useState<string | null>(null)

  const navigateTo = useCallback((chapterId: string) => {
    const currentIdx = chapters.findIndex(ch => ch.id === currentChapterId)
    const targetIdx = chapters.findIndex(ch => ch.id === chapterId)
    setDirection(targetIdx >= currentIdx ? 1 : -1)
    navigate(`/${chapterId}`)
  }, [navigate, currentChapterId])

  const goNext = useCallback(() => {
    const idx = chapters.findIndex(ch => ch.id === currentChapterId)
    if (idx < chapters.length - 1) {
      setDirection(1)
      navigate(`/${chapters[idx + 1].id}`)
    }
  }, [navigate, currentChapterId])

  const goPrev = useCallback(() => {
    const idx = chapters.findIndex(ch => ch.id === currentChapterId)
    if (idx > 0) {
      setDirection(-1)
      navigate(`/${chapters[idx - 1].id}`)
    }
  }, [navigate, currentChapterId])

  return (
    <NavigationContext.Provider value={{
      direction,
      navigateTo,
      goNext,
      goPrev,
      currentChapterId,
      setCurrentChapterId,
    }}>
      {children}
    </NavigationContext.Provider>
  )
}

export function useNavigation() {
  return useContext(NavigationContext)
}
