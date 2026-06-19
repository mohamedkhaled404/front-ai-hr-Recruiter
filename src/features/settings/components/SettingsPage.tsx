import { Card } from '@/shared/components/ui/Card'
import { Input } from '@/shared/components/ui/Input'
import { Button } from '@/shared/components/ui/Button'

export function SettingsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h2 className="section-title">Settings</h2>
        <p className="section-subtitle">Manage your profile and workspace preferences</p>
      </div>

      <Card>
        <h3 className="text-lg font-semibold text-text">Profile</h3>
        <form className="mt-6 space-y-5">
          <Input label="Full name" defaultValue="Sarah Johnson" />
          <Input label="Email" type="email" defaultValue="sarah.johnson@company.com" />
          <Input label="Company" defaultValue="Acme Inc." />
          <Button>Save changes</Button>
        </form>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold text-text">Notifications</h3>
        <div className="mt-6 space-y-4 text-sm text-text-muted">
          <label className="flex items-center justify-between gap-4 rounded-xl bg-surface-muted px-4 py-4">
            <span>New candidate applications</span>
            <input type="checkbox" defaultChecked className="rounded border-border" />
          </label>
          <label className="flex items-center justify-between gap-4 rounded-xl bg-surface-muted px-4 py-4">
            <span>Interview reminders</span>
            <input type="checkbox" defaultChecked className="rounded border-border" />
          </label>
          <label className="flex items-center justify-between gap-4 rounded-xl bg-surface-muted px-4 py-4">
            <span>Weekly hiring summary</span>
            <input type="checkbox" className="rounded border-border" />
          </label>
        </div>
      </Card>
    </div>
  )
}
