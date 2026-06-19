import type { ReactNode } from 'react'

interface AuthLayoutProps {
  title: string
  subtitle: string
  children: ReactNode
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-primary-600 px-12 py-16 text-white lg:flex lg:flex-col lg:justify-between">
        <div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-lg font-bold">
            HR
          </div>
          <h2 className="mt-10 max-w-md text-4xl font-semibold leading-tight">
            Hire smarter with your AI-powered recruitment workspace.
          </h2>
          <p className="mt-4 max-w-md text-base text-indigo-100">
            Manage jobs, track candidates, and streamline hiring decisions from one
            responsive dashboard.
          </p>
        </div>

        <div className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur">
          <p className="text-sm text-indigo-100">Trusted by HR teams</p>
          <p className="mt-2 text-2xl font-semibold">2,400+ candidates processed</p>
        </div>
      </section>

      <section className="flex items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-600 text-lg font-bold text-white">
              HR
            </div>
          </div>
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-text">{title}</h1>
            <p className="mt-2 text-sm text-text-muted">{subtitle}</p>
          </div>
          {children}
        </div>
      </section>
    </div>
  )
}
