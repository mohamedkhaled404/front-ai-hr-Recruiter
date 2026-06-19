import { Link } from 'react-router-dom'
import { ArrowLeft, Mail, MapPin } from 'lucide-react'
import { getJobById } from '@/features/jobs/types/job.types'
import type { Candidate } from '@/features/candidates/types/candidate.types'
import { Badge } from '@/shared/components/ui/Badge'
import { Button } from '@/shared/components/ui/Button'
import { Card } from '@/shared/components/ui/Card'
import { Avatar } from '@/shared/components/ui/Avatar'

interface CandidateProfilePageProps {
  candidate: Candidate
}

export function CandidateProfilePage({ candidate }: CandidateProfilePageProps) {
  const job = getJobById(candidate.jobId)

  return (
    <div className="space-y-6">
      <Link
        to="/candidates"
        className="inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-text"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to candidates
      </Link>

      <Card>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-start gap-4">
            <Avatar name={candidate.name} size="lg" />
            <div>
              <h2 className="section-title">{candidate.name}</h2>
              <p className="section-subtitle">{candidate.role}</p>
              <div className="mt-4 space-y-2 text-sm text-text-muted">
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  {candidate.email}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {candidate.location}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Badge variant="success">{`Match ${candidate.score}%`}</Badge>
            <Badge variant="info">{candidate.status}</Badge>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-text">Summary</h3>
          <p className="mt-4 text-sm leading-7 text-text-muted">{candidate.summary}</p>

          <h4 className="mt-8 text-base font-semibold text-text">Skills</h4>
          <div className="mt-4 flex flex-wrap gap-2">
            {candidate.skills.map((skill) => (
              <Badge key={skill}>{skill}</Badge>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-text">Application Details</h3>
          <dl className="mt-6 space-y-4 text-sm">
            <div>
              <dt className="text-text-muted">Experience</dt>
              <dd className="mt-1 font-medium text-text">{candidate.experience}</dd>
            </div>
            <div>
              <dt className="text-text-muted">Applied on</dt>
              <dd className="mt-1 font-medium text-text">{candidate.appliedAt}</dd>
            </div>
            <div>
              <dt className="text-text-muted">Applied for</dt>
              <dd className="mt-1 font-medium text-text">{job?.title ?? 'Unknown role'}</dd>
            </div>
          </dl>

          <div className="mt-8 space-y-3">
            <Button fullWidth>Move to interview</Button>
            <Button fullWidth variant="secondary">
              Send message
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
