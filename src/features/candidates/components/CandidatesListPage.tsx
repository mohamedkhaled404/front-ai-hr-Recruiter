import { useMemo, useState } from 'react'
import { CandidateCard } from '@/features/candidates/components/CandidateCard'
import { mockCandidates } from '@/features/candidates/types/candidate.types'
import { Input } from '@/shared/components/ui/Input'
import { Select } from '@/shared/components/ui/Select'
import { EmptyState } from '@/shared/components/common/EmptyState'

export function CandidatesListPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredCandidates = useMemo(() => {
    return mockCandidates.filter((candidate) => {
      const matchesSearch =
        candidate.name.toLowerCase().includes(search.toLowerCase()) ||
        candidate.role.toLowerCase().includes(search.toLowerCase())
      const matchesStatus = statusFilter === 'all' || candidate.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [search, statusFilter])

  return (
    <div className="space-y-6">
      <div>
        <h2 className="section-title">Candidates</h2>
        <p className="section-subtitle">Review applicants and track hiring stages</p>
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_220px]">
        <Input
          placeholder="Search by name or role"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <Select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          options={[
            { label: 'All stages', value: 'all' },
            { label: 'Applied', value: 'applied' },
            { label: 'Screening', value: 'screening' },
            { label: 'Interview', value: 'interview' },
            { label: 'Offer', value: 'offer' },
          ]}
        />
      </div>

      {filteredCandidates.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredCandidates.map((candidate) => (
            <CandidateCard key={candidate.id} candidate={candidate} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No candidates found"
          description="Try changing your filters or check back when new applications arrive."
        />
      )}
    </div>
  )
}
