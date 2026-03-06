import { createClient } from '@/lib/supabase/server'
import { StatusDot } from '@/components/ui/StatusDot'
import { formatDate, formatDuration } from '@/lib/utils/dates'
import type { RunStatus } from '@/lib/types'

export const metadata = { title: 'Admin Overview' }

export default async function AdminOverviewPage() {
  const supabase = await createClient()

  const { data: runs } = await supabase
    .from('daily_runs')
    .select('*')
    .order('run_date', { ascending: false })
    .limit(10)

  const { count: totalOpportunities } = await supabase
    .from('opportunities')
    .select('*', { count: 'exact', head: true })

  const { count: totalPapers } = await supabase
    .from('research_papers')
    .select('*', { count: 'exact', head: true })

  const lastRun = runs?.[0]
  const successCount = runs?.filter((r) => r.status === 'success').length ?? 0

  return (
    <div>
      <h1 className="text-2xl font-serif text-text-primary mb-6">Overview</h1>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <StatCard label="Total Opportunities" value={totalOpportunities ?? 0} />
        <StatCard label="Papers Processed" value={totalPapers ?? 0} />
        <StatCard label="Successful Runs (last 10)" value={successCount} />
      </div>

      {/* Last run status */}
      {lastRun && (
        <div className="bg-surface border border-border rounded-xl p-5 mb-6">
          <p className="text-xs font-medium uppercase tracking-wider text-text-muted mb-2">Last Run</p>
          <div className="flex items-center gap-4">
            <StatusDot status={lastRun.status as RunStatus} showLabel />
            <span className="text-sm text-text-secondary">{formatDate(lastRun.run_date)}</span>
            {lastRun.duration_ms && (
              <span className="text-sm text-text-muted">{formatDuration(lastRun.duration_ms)}</span>
            )}
          </div>
          {lastRun.error_message && (
            <p className="mt-2 text-sm text-red-600 font-mono">{lastRun.error_message}</p>
          )}
        </div>
      )}

      {/* Recent runs table */}
      <div>
        <h2 className="text-lg font-serif text-text-primary mb-3">Recent Runs</h2>
        <div className="border border-border rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="text-left px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-text-muted">Date</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-text-muted">Status</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-text-muted">Papers</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-text-muted">Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-surface">
              {(runs ?? []).map((run) => (
                <tr key={run.id}>
                  <td className="px-4 py-3 text-text-primary">{formatDate(run.run_date)}</td>
                  <td className="px-4 py-3">
                    <StatusDot status={run.status as RunStatus} showLabel />
                  </td>
                  <td className="px-4 py-3 text-text-secondary font-mono">{run.papers_fetched}</td>
                  <td className="px-4 py-3 text-text-muted">
                    {run.duration_ms ? formatDuration(run.duration_ms) : '—'}
                  </td>
                </tr>
              ))}
              {(runs ?? []).length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-text-muted">No runs yet</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-surface border border-border rounded-xl p-4">
      <p className="text-xs text-text-muted mb-1">{label}</p>
      <p className="text-3xl font-mono font-medium text-text-primary">{value}</p>
    </div>
  )
}
