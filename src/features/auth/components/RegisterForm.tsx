import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/shared/components/ui/Button'
import { Input } from '@/shared/components/ui/Input'
import { AuthLayout } from '@/shared/components/layout/AuthLayout'

export function RegisterForm() {
  const navigate = useNavigate()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    navigate('/dashboard')
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start managing your hiring workflow in minutes."
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <Input label="Full name" name="name" placeholder="Sarah Johnson" required />
        <Input label="Work email" type="email" name="email" placeholder="you@company.com" required />
        <Input label="Company" name="company" placeholder="Acme Inc." required />
        <Input
          label="Password"
          type="password"
          name="password"
          placeholder="Create a strong password"
          required
        />

        <Button type="submit" fullWidth>
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-text-muted">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-primary-600 hover:text-primary-700">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  )
}
