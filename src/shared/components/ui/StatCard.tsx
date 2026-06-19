import type { ReactNode } from 'react'
import { cn } from '@/shared/utils/cn'

interface StatCardProps {
  title: string
  value: string | number
  change?: string
  icon: ReactNode
  trend?: 'up' | 'down' | 'neutral'
}

export function StatCard({ title, value, change, icon, trend = 'neutral' }: StatCardProps) {
  const trendClasses = {
    up: 'text-success',
    down: 'text-danger',
    neutral: 'text-text-muted',
  }

  return (
    <article className="card-surface p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-text-muted">{title}</p>
          <p className="mt-2 text-3xl font-semibold text-text">{value}</p>
          {change ? (
            <p className={cn('mt-2 text-sm font-medium', trendClasses[trend])}>{change}</p>
          ) : null}
        </div>
        <div className="rounded-2xl bg-primary-50 p-3 text-primary-600">{icon}</div>
      </div>
    </article>
  )
}
