import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { JobCard } from '@/features/jobs/components/JobCard'
import { mockJobs } from '@/features/jobs/types/job.types'
import { Button } from '@/shared/components/ui/Button'
import { Input } from '@/shared/components/ui/Input'
import { Select } from '@/shared/components/ui/Select'
import { EmptyState } from '@/shared/components/common/EmptyState'

export function JobsListPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredJobs = useMemo(() => {
    return mockJobs.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.department.toLowerCase().includes(search.toLowerCase())
      const matchesStatus = statusFilter === 'all' || job.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [search, statusFilter])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="section-title">Jobs</h2>
          <p className="section-subtitle">Manage open roles and track applicant volume</p>
        </div>
        <Link to="/jobs/new">
          <Button>
            <Plus className="h-4 w-4" />
            Post new job
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_220px]">
        <Input
          placeholder="Search by title or department"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <Select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          options={[
            { label: 'All statuses', value: 'all' },
            { label: 'Open', value: 'open' },
            { label: 'Draft', value: 'draft' },
            { label: 'Closed', value: 'closed' },
          ]}
        />
      </div>

      {filteredJobs.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No jobs found"
          description="Try adjusting your search or create a new job posting."
          action={
            <Link to="/jobs/new">
              <Button>Post new job</Button>
            </Link>
          }
        />
      )}
    </div>
  )
}
