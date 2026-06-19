import { Link } from 'react-router-dom'
import { Button } from '@/shared/components/ui/Button'

interface NotFoundPageProps {
  message?: string
}

export function NotFoundPage({
  message = 'The page you are looking for does not exist.',
}: NotFoundPageProps) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-600">404</p>
      <h1 className="mt-4 text-3xl font-semibold text-text">Page not found</h1>
      <p className="mt-3 max-w-md text-sm text-text-muted">{message}</p>
      <Link to="/dashboard" className="mt-8">
        <Button>Back to dashboard</Button>
      </Link>
    </div>
  )
}
