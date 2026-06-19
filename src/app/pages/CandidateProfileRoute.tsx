import { useParams } from 'react-router-dom'
import { CandidateProfilePage } from '@/features/candidates/components/CandidateProfilePage'
import { getCandidateById } from '@/features/candidates/types/candidate.types'
import { NotFoundPage } from '@/app/pages/NotFoundPage'

export function CandidateProfileRoute() {
  const { candidateId } = useParams()
  const candidate = candidateId ? getCandidateById(candidateId) : undefined

  if (!candidate) {
    return <NotFoundPage message="This candidate profile could not be found." />
  }

  return <CandidateProfilePage candidate={candidate} />
}
