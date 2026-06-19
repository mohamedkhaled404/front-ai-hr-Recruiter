import { BriefcaseBusiness, CalendarDays, TrendingUp, Users } from 'lucide-react'
import { recentActivities, dashboardStats } from '@/features/dashboard/types/dashboard.types'
import { mockCandidates } from '@/features/candidates/types/candidate.types'
import { mockJobs } from '@/features/jobs/types/job.types'
import { Card } from '@/shared/components/ui/Card'
import { StatCard } from '@/shared/components/ui/StatCard'
import { Badge } from '@/shared/components/ui/Badge'
import { Avatar } from '@/shared/components/ui/Avatar'

const statIcons = {
  'open-jobs': BriefcaseBusiness,
  'active-candidates': Users,
  interviews: CalendarDays,
  'hire-rate': TrendingUp,
}

export function DashboardOverview() {
  const topCandidates = [...mockCandidates]
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)

  return (
    <div className="space-y-8">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => {
          const Icon = statIcons[stat.id as keyof typeof statIcons]
          return (
            <StatCard
              key={stat.id}
              title={stat.title}
              value={stat.value}
              change={stat.change}
              trend={stat.trend}
              icon={<Icon className="h-6 w-6" />}
            />
          )
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h2 className="section-title">Recent Activity</h2>
              <p className="section-subtitle">Latest updates across your hiring pipeline</p>
            </div>
          </div>

          <ul className="space-y-4">
            {recentActivities.map((activity) => (
              <li
                key={activity.id}
                className="rounded-2xl border border-border bg-surface-muted px-4 py-4 sm:px-5"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-medium text-text">{activity.title}</p>
                    <p className="text-sm text-text-muted">{activity.description}</p>
                  </div>
                  <span className="text-xs font-medium text-text-muted">{activity.time}</span>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <h2 className="section-title">Top Candidates</h2>
          <p className="section-subtitle">Highest scoring applicants this week</p>

          <ul className="mt-6 space-y-4">
            {topCandidates.map((candidate) => (
              <li key={candidate.id} className="flex items-center gap-3 rounded-2xl bg-surface-muted p-4">
                <Avatar name={candidate.name} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-text">{candidate.name}</p>
                  <p className="truncate text-sm text-text-muted">{candidate.role}</p>
                </div>
                <Badge variant="success">{`${candidate.score}%`}</Badge>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section>
        <Card>
          <div className="mb-6">
            <h2 className="section-title">Open Positions Snapshot</h2>
            <p className="section-subtitle">Quick view of active job postings</p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-text-muted">
                  <th className="px-4 py-3 font-medium">Job Title</th>
                  <th className="px-4 py-3 font-medium">Department</th>
                  <th className="px-4 py-3 font-medium">Applicants</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockJobs
                  .filter((job) => job.status === 'open')
                  .map((job) => (
                    <tr key={job.id} className="border-b border-border last:border-0">
                      <td className="px-4 py-4 font-medium text-text">{job.title}</td>
                      <td className="px-4 py-4 text-text-muted">{job.department}</td>
                      <td className="px-4 py-4 text-text-muted">{job.applicants}</td>
                      <td className="px-4 py-4">
                        <Badge variant="success">Open</Badge>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </Card>
      </section>
    </div>
  )
}
