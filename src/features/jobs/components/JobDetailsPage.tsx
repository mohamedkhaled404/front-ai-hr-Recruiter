import { Link } from 'react-router-dom'
import { ArrowLeft, MapPin, Users } from 'lucide-react'
import { getCandidatesByJobId } from '@/features/candidates/types/candidate.types'
import type { Job } from '@/features/jobs/types/job.types'
import { Badge } from '@/shared/components/ui/Badge'
import { Button } from '@/shared/components/ui/Button'
import { Card } from '@/shared/components/ui/Card'
import { Avatar } from '@/shared/components/ui/Avatar'

interface JobDetailsPageProps {
  job: Job
}

export function JobDetailsPage({ job }: JobDetailsPageProps) {
  const candidates = getCandidatesByJobId(job.id)

  return (
    <div className="space-y-6">
      <Link
        to="/jobs"
        className="inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-text"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to jobs
      </Link>

      <Card>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="section-title">{job.title}</h2>
              <Badge variant={job.status === 'open' ? 'success' : 'warning'}>
                {job.status}
              </Badge>
            </div>
            <p className="section-subtitle">{job.department}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-text-muted">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {job.location}
              </span>
              <span className="inline-flex items-center gap-2">
                <Users className="h-4 w-4" />
                {job.applicants} applicants
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button variant="secondary">Edit job</Button>
            <Button>Share posting</Button>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-text">Job Description</h3>
          <p className="mt-4 text-sm leading-7 text-text-muted">{job.description}</p>

          <h4 className="mt-8 text-base font-semibold text-text">Requirements</h4>
          <ul className="mt-4 space-y-2 text-sm text-text-muted">
            {job.requirements.map((requirement) => (
              <li key={requirement} className="rounded-xl bg-surface-muted px-4 py-3">
                {requirement}
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-text">Applicants</h3>
          <p className="mt-1 text-sm text-text-muted">{candidates.length} candidates linked</p>

          <ul className="mt-6 space-y-4">
            {candidates.map((candidate) => (
              <li key={candidate.id}>
                <Link
                  to={`/candidates/${candidate.id}`}
                  className="flex items-center gap-3 rounded-2xl bg-surface-muted p-4 transition-colors hover:bg-primary-50"
                >
                  <Avatar name={candidate.name} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-text">{candidate.name}</p>
                    <p className="truncate text-sm text-text-muted">{candidate.status}</p>
                  </div>
                  <Badge variant="info">{`${candidate.score}%`}</Badge>
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}
