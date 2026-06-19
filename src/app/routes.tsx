import { Navigate, Route, Routes } from 'react-router-dom'
import { LoginForm } from '@/features/auth/components/LoginForm'
import { RegisterForm } from '@/features/auth/components/RegisterForm'
import { DashboardOverview } from '@/features/dashboard/components/DashboardOverview'
import { JobsListPage } from '@/features/jobs/components/JobsListPage'
import { CreateJobPage } from '@/features/jobs/components/CreateJobPage'
import { CandidatesListPage } from '@/features/candidates/components/CandidatesListPage'
import { SettingsPage } from '@/features/settings/components/SettingsPage'
import { DashboardLayout } from '@/shared/components/layout/DashboardLayout'
import { JobDetailsRoute } from '@/app/pages/JobDetailsRoute'
import { CandidateProfileRoute } from '@/app/pages/CandidateProfileRoute'
import { NotFoundPage } from '@/app/pages/NotFoundPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/login" element={<LoginForm />} />
      <Route path="/register" element={<RegisterForm />} />

      <Route
        element={
          <DashboardLayout
            title="Dashboard"
            subtitle="Overview of your hiring pipeline"
          />
        }
      >
        <Route path="/dashboard" element={<DashboardOverview />} />
      </Route>

      <Route
        element={
          <DashboardLayout title="Jobs" subtitle="Manage open roles and hiring demand" />
        }
      >
        <Route path="/jobs" element={<JobsListPage />} />
        <Route path="/jobs/new" element={<CreateJobPage />} />
        <Route path="/jobs/:jobId" element={<JobDetailsRoute />} />
      </Route>

      <Route
        element={
          <DashboardLayout
            title="Candidates"
            subtitle="Track applicants through every stage"
          />
        }
      >
        <Route path="/candidates" element={<CandidatesListPage />} />
        <Route path="/candidates/:candidateId" element={<CandidateProfileRoute />} />
      </Route>

      <Route
        element={
          <DashboardLayout title="Settings" subtitle="Update your account preferences" />
        }
      >
        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
