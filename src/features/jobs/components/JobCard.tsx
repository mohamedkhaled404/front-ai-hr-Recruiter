import { Link } from 'react-router-dom'
import { MapPin, Users } from 'lucide-react'
import type { Job } from '@/features/jobs/types/job.types'
import { Badge } from '@/shared/components/ui/Badge'
import { Button } from '@/shared/components/ui/Button'
import { Card } from '@/shared/components/ui/Card'

interface JobCardProps {
  job: Job
}

const statusVariant = {
  open: 'success',
  closed: 'default',
  draft: 'warning',
} as const

export function JobCard({ job }: JobCardProps) {
  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-text">{job.title}</h3>
          <p className="mt-1 text-sm text-text-muted">{job.department}</p>
        </div>
        <Badge variant={statusVariant[job.status]}>{job.status}</Badge>
      </div>

      <div className="mt-4 space-y-2 text-sm text-text-muted">
        <p className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          {job.location}
        </p>
        <p className="flex items-center gap-2">
          <Users className="h-4 w-4" />
          {job.applicants} applicants
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <Badge>{job.type}</Badge>
        <Badge variant="info">{job.salary}</Badge>
      </div>

      <div className="mt-auto pt-6">
        <Link to={`/jobs/${job.id}`} className="block">
          <Button variant="secondary" fullWidth>
            View details
          </Button>
        </Link>
      </div>
    </Card>
  )
}
