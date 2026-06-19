import { useParams } from 'react-router-dom'
import { JobDetailsPage } from '@/features/jobs/components/JobDetailsPage'
import { getJobById } from '@/features/jobs/types/job.types'
import { NotFoundPage } from '@/app/pages/NotFoundPage'

export function JobDetailsRoute() {
  const { jobId } = useParams()
  const job = jobId ? getJobById(jobId) : undefined

  if (!job) {
    return <NotFoundPage message="This job posting could not be found." />
  }

  return <JobDetailsPage job={job} />
}
