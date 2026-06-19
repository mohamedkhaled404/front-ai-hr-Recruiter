import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/shared/components/ui/Button'
import { Input } from '@/shared/components/ui/Input'
import { AuthLayout } from '@/shared/components/layout/AuthLayout'

export function LoginForm() {
  const navigate = useNavigate()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    navigate('/dashboard')
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to manage jobs, candidates, and hiring pipelines."
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <Input label="Email address" type="email" name="email" placeholder="you@company.com" required />
        <Input
          label="Password"
          type="password"
          name="password"
          placeholder="Enter your password"
          required
        />

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-text-muted">
            <input type="checkbox" className="rounded border-border" />
            Remember me
          </label>
          <a href="#" className="font-medium text-primary-600 hover:text-primary-700">
            Forgot password?
          </a>
        </div>

        <Button type="submit" fullWidth>
          Sign in
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-text-muted">
        Don&apos;t have an account?{' '}
        <Link to="/register" className="font-medium text-primary-600 hover:text-primary-700">
          Create one
        </Link>
      </p>
    </AuthLayout>
  )
}
