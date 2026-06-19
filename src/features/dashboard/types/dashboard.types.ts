export interface DashboardStat {
  id: string
  title: string
  value: string
  change: string
  trend: 'up' | 'down' | 'neutral'
}

export interface ActivityItem {
  id: string
  title: string
  description: string
  time: string
}

export const dashboardStats: DashboardStat[] = [
  {
    id: 'open-jobs',
    title: 'Open Jobs',
    value: '12',
    change: '+2 this week',
    trend: 'up',
  },
  {
    id: 'active-candidates',
    title: 'Active Candidates',
    value: '156',
    change: '+18 this week',
    trend: 'up',
  },
  {
    id: 'interviews',
    title: 'Interviews Scheduled',
    value: '24',
    change: '6 today',
    trend: 'neutral',
  },
  {
    id: 'hire-rate',
    title: 'Hire Rate',
    value: '32%',
    change: '+4% vs last month',
    trend: 'up',
  },
]

export const recentActivities: ActivityItem[] = [
  {
    id: 'activity-1',
    title: 'New application received',
    description: 'Ahmed Hassan applied for Senior Frontend Engineer',
    time: '2 hours ago',
  },
  {
    id: 'activity-2',
    title: 'Interview scheduled',
    description: 'Mariam Ali moved to interview stage for Product Designer',
    time: '5 hours ago',
  },
  {
    id: 'activity-3',
    title: 'Offer sent',
    description: 'Omar Farouk received an offer for Senior Frontend Engineer',
    time: 'Yesterday',
  },
  {
    id: 'activity-4',
    title: 'Job published',
    description: 'HR Operations Specialist draft was published',
    time: '2 days ago',
  },
]
