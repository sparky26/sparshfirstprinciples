import { useState } from 'react'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { ReadingProgressBar } from './ReadingProgressBar'

interface AppShellProps {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white dark:bg-surface-dark transition-colors duration-300">
      <ReadingProgressBar />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:pl-sidebar">
        <Header onMenuToggle={() => setSidebarOpen(true)} />
        <main className="max-w-content mx-auto px-4 sm:px-6 py-8">
          {children}
        </main>
      </div>
    </div>
  )
}
