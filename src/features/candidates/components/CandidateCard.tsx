import { Link } from 'react-router-dom'
import { Mail, MapPin } from 'lucide-react'
import type { Candidate } from '@/features/candidates/types/candidate.types'
import { Badge } from '@/shared/components/ui/Badge'
import { Card } from '@/shared/components/ui/Card'
import { Avatar } from '@/shared/components/ui/Avatar'

interface CandidateCardProps {
  candidate: Candidate
}

const statusVariant = {
  applied: 'info',
  screening: 'warning',
  interview: 'info',
  offer: 'success',
  hired: 'success',
  rejected: 'danger',
} as const

export function CandidateCard({ candidate }: CandidateCardProps) {
  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-start gap-4">
        <Avatar name={candidate.name} size="lg" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold text-text">{candidate.name}</h3>
            <Badge variant={statusVariant[candidate.status]}>{candidate.status}</Badge>
          </div>
          <p className="mt-1 text-sm text-text-muted">{candidate.role}</p>
        </div>
      </div>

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

      <div className="mt-4 flex flex-wrap gap-2">
        {candidate.skills.slice(0, 3).map((skill) => (
          <Badge key={skill}>{skill}</Badge>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between pt-6">
        <Badge variant="success">{`Match ${candidate.score}%`}</Badge>
        <Link
          to={`/candidates/${candidate.id}`}
          className="text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          View profile
        </Link>
      </div>
    </Card>
  )
}
