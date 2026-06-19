import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Header } from '@/shared/components/layout/Header'
import { Sidebar } from '@/shared/components/layout/Sidebar'

interface DashboardLayoutProps {
  title: string
  subtitle?: string
}

export function DashboardLayout({ title, subtitle }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-surface-muted">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          title={title}
          subtitle={subtitle}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="page-container flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
