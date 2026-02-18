import { useEffect, lazy, Suspense } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { pageVariants } from '../lib/animations'
import { getChapterById } from '../lib/chapters'
import { useProgress } from '../context/ProgressContext'
import { useNavigation } from '../context/NavigationContext'
import { ChapterNav } from '../components/layout/ChapterNav'
import { SkeletonLoader } from '../components/layout/SkeletonLoader'

const chapterComponents: Record<string, React.LazyExoticComponent<React.ComponentType>> = {
  'ai-fp-01': lazy(() => import('../chapters/Chapter01')),
  'ai-fp-02': lazy(() => import('../chapters/Chapter13')),
  'ai-fp-03': lazy(() => import('../chapters/Chapter02')),
  'ai-fp-04': lazy(() => import('../chapters/Chapter03')),
  'ai-fp-05': lazy(() => import('../chapters/Chapter04')),
  'ai-fp-06': lazy(() => import('../chapters/Chapter05')),
  'ai-fp-07': lazy(() => import('../chapters/Chapter06')),
  'ai-fp-08': lazy(() => import('../chapters/Chapter07')),
  'ai-fp-09': lazy(() => import('../chapters/Chapter08')),
  'ai-fp-10': lazy(() => import('../chapters/Chapter09')),
  'ai-fp-11': lazy(() => import('../chapters/Chapter10')),
  'ai-fp-12': lazy(() => import('../chapters/Chapter11')),
  'ai-fp-13': lazy(() => import('../chapters/Chapter12')),
}

export function ChapterPage() {
  const { chapterId } = useParams<{ chapterId: string }>()
  const { markVisited } = useProgress()
  const { direction, setCurrentChapterId } = useNavigation()

  const chapter = chapterId ? getChapterById(chapterId) : undefined
  const ChapterComponent = chapterId ? chapterComponents[chapterId] : undefined

  useEffect(() => {
    if (chapterId && chapter) {
      setCurrentChapterId(chapterId)
      markVisited(chapterId)
      document.title = `${chapter.title} — First Principles in AI`
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [chapterId, chapter, setCurrentChapterId, markVisited])

  if (!chapter || !ChapterComponent) {
    return <Navigate to="/ai-fp-01" replace />
  }

  return (
    <motion.div
      key={chapterId}
      custom={direction}
      variants={pageVariants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      <Suspense fallback={<SkeletonLoader />}>
        <ChapterComponent />
      </Suspense>
      <ChapterNav chapterId={chapterId!} />
    </motion.div>
  )
}
