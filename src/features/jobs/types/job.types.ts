import type { EmploymentType, JobStatus } from '@/shared/types/common'

export interface Job {
  id: string
  title: string
  department: string
  location: string
  type: EmploymentType
  status: JobStatus
  applicants: number
  postedAt: string
  salary: string
  description: string
  requirements: string[]
}

export const mockJobs: Job[] = [
  {
    id: 'job-1',
    title: 'Senior Frontend Engineer',
    department: 'Engineering',
    location: 'Remote',
    type: 'full-time',
    status: 'open',
    applicants: 48,
    postedAt: '2026-06-01',
    salary: '$95k - $120k',
    description:
      'Build responsive hiring experiences with React, TypeScript, and modern UI patterns.',
    requirements: ['5+ years React', 'TypeScript', 'Design systems', 'Team leadership'],
  },
  {
    id: 'job-2',
    title: 'Product Designer',
    department: 'Design',
    location: 'Cairo, EG',
    type: 'full-time',
    status: 'open',
    applicants: 32,
    postedAt: '2026-06-04',
    salary: '$70k - $90k',
    description: 'Shape end-to-end hiring workflows and maintain the HR design system.',
    requirements: ['Figma expertise', 'UX research', 'Design tokens', 'Prototyping'],
  },
  {
    id: 'job-3',
    title: 'HR Operations Specialist',
    department: 'People',
    location: 'Hybrid',
    type: 'contract',
    status: 'draft',
    applicants: 0,
    postedAt: '2026-06-10',
    salary: '$55k - $65k',
    description: 'Support onboarding, compliance, and candidate communication workflows.',
    requirements: ['HR operations', 'ATS tools', 'Communication', 'Documentation'],
  },
  {
    id: 'job-4',
    title: 'Data Analyst Intern',
    department: 'Analytics',
    location: 'On-site',
    type: 'internship',
    status: 'closed',
    applicants: 76,
    postedAt: '2026-05-12',
    salary: '$1,500 / month',
    description: 'Analyze hiring funnel metrics and support reporting for HR leadership.',
    requirements: ['SQL basics', 'Excel/Sheets', 'Dashboards', 'Attention to detail'],
  },
]

export function getJobById(id: string): Job | undefined {
  return mockJobs.find((job) => job.id === id)
}
