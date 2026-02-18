import { Suspense, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import { ProgressProvider } from './context/ProgressContext'
import { NavigationProvider } from './context/NavigationContext'
import { AppShell } from './components/layout/AppShell'
import { SkeletonLoader } from './components/layout/SkeletonLoader'
import { ChapterPage } from './pages/ChapterPage'

function AppRoutes() {
  const location = useLocation()

  // Redirect old hash format (#ai-fp-01 → #/ai-fp-01)
  useEffect(() => {
    const hash = window.location.hash
    if (hash && !hash.startsWith('#/') && /^#ai-fp-\d{2}$/.test(hash)) {
      window.location.hash = '#/' + hash.slice(1)
    }
  }, [])

  return (
    <AppShell>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/:chapterId" element={
            <Suspense fallback={<SkeletonLoader />}>
              <ChapterPage />
            </Suspense>
          } />
          <Route path="*" element={<Navigate to="/ai-fp-01" replace />} />
        </Routes>
      </AnimatePresence>
    </AppShell>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <ProgressProvider>
        <NavigationProvider>
          <AppRoutes />
        </NavigationProvider>
      </ProgressProvider>
    </ThemeProvider>
  )
}
