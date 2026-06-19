import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/shared/components/ui/Button'
import { Card } from '@/shared/components/ui/Card'
import { Input } from '@/shared/components/ui/Input'
import { Select } from '@/shared/components/ui/Select'

export function CreateJobPage() {
  const navigate = useNavigate()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    navigate('/jobs')
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        to="/jobs"
        className="inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-text"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to jobs
      </Link>

      <div>
        <h2 className="section-title">Post a new job</h2>
        <p className="section-subtitle">Create a job listing and publish it to your careers page</p>
      </div>

      <Card>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <Input label="Job title" name="title" placeholder="Senior Frontend Engineer" required />
          <div className="grid gap-5 md:grid-cols-2">
            <Input label="Department" name="department" placeholder="Engineering" required />
            <Input label="Location" name="location" placeholder="Remote" required />
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <Select
              label="Employment type"
              name="type"
              options={[
                { label: 'Full-time', value: 'full-time' },
                { label: 'Part-time', value: 'part-time' },
                { label: 'Contract', value: 'contract' },
                { label: 'Internship', value: 'internship' },
              ]}
            />
            <Input label="Salary range" name="salary" placeholder="$80k - $100k" />
          </div>
          <Input
            label="Job description"
            name="description"
            placeholder="Describe the role and responsibilities"
            required
          />
          <Input
            label="Requirements"
            name="requirements"
            placeholder="React, TypeScript, 3+ years experience"
            hint="Separate requirements with commas"
          />

          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <Button type="submit" className="sm:flex-1">
              Publish job
            </Button>
            <Button type="button" variant="secondary" className="sm:flex-1">
              Save as draft
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
