import type { ApplicationStatus } from '@/shared/types/common'

export interface Candidate {
  id: string
  name: string
  email: string
  role: string
  experience: string
  location: string
  status: ApplicationStatus
  score: number
  appliedAt: string
  skills: string[]
  jobId: string
  summary: string
}

export const mockCandidates: Candidate[] = [
  {
    id: 'candidate-1',
    name: 'Ahmed Hassan',
    email: 'ahmed.hassan@email.com',
    role: 'Senior Frontend Engineer',
    experience: '6 years',
    location: 'Cairo, EG',
    status: 'interview',
    score: 92,
    appliedAt: '2026-06-08',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Testing'],
    jobId: 'job-1',
    summary: 'Strong frontend engineer with experience building scalable HR dashboards.',
  },
  {
    id: 'candidate-2',
    name: 'Mariam Ali',
    email: 'mariam.ali@email.com',
    role: 'Product Designer',
    experience: '4 years',
    location: 'Remote',
    status: 'screening',
    score: 88,
    appliedAt: '2026-06-09',
    skills: ['Figma', 'Design Systems', 'UX Research'],
    jobId: 'job-2',
    summary: 'Design-focused candidate with a portfolio of SaaS recruitment products.',
  },
  {
    id: 'candidate-3',
    name: 'Omar Farouk',
    email: 'omar.farouk@email.com',
    role: 'Senior Frontend Engineer',
    experience: '5 years',
    location: 'Alexandria, EG',
    status: 'offer',
    score: 95,
    appliedAt: '2026-06-03',
    skills: ['React', 'Next.js', 'GraphQL', 'Leadership'],
    jobId: 'job-1',
    summary: 'Experienced engineer with leadership background and strong system design skills.',
  },
  {
    id: 'candidate-4',
    name: 'Layla Nabil',
    email: 'layla.nabil@email.com',
    role: 'Data Analyst Intern',
    experience: '1 year',
    location: 'Giza, EG',
    status: 'applied',
    score: 81,
    appliedAt: '2026-06-11',
    skills: ['SQL', 'Excel', 'Power BI'],
    jobId: 'job-4',
    summary: 'Motivated intern candidate with analytics coursework and dashboard projects.',
  },
]

export function getCandidateById(id: string): Candidate | undefined {
  return mockCandidates.find((candidate) => candidate.id === id)
}

export function getCandidatesByJobId(jobId: string): Candidate[] {
  return mockCandidates.filter((candidate) => candidate.jobId === jobId)
}
