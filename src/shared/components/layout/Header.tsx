import { Bell, Menu, Search } from 'lucide-react'
import { Avatar } from '@/shared/components/ui/Avatar'
import { Input } from '@/shared/components/ui/Input'

interface HeaderProps {
  title: string
  subtitle?: string
  onMenuClick: () => void
}

export function Header({ title, subtitle, onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur">
      <div className="flex flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="rounded-xl border border-border p-2 text-text-muted hover:bg-surface-muted lg:hidden"
              onClick={onMenuClick}
              aria-label="Open sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-xl font-semibold text-text sm:text-2xl">{title}</h1>
              {subtitle ? <p className="text-sm text-text-muted">{subtitle}</p> : null}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="relative rounded-xl border border-border p-2 text-text-muted hover:bg-surface-muted"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-danger" />
            </button>
            <Avatar name="Sarah Johnson" size="md" />
          </div>
        </div>

        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <Input
            placeholder="Search jobs, candidates, or departments..."
            className="pl-11"
            aria-label="Search"
          />
        </div>
      </div>
    </header>
  )
}
