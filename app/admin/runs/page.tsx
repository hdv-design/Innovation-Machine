import { createClient } from '@/lib/supabase/server'
import { StatusDot } from '@/components/ui/StatusDot'
import { formatDate, formatDateTime, formatDuration } from '@/lib/utils/dates'
import type { RunStatus } from '@/lib/types'

export const metadata = { title: 'Run Logs' }

export default async function RunsPage() {
  const supabase = await createClient()

  const { data: runs } = await supabase
    .from('daily_runs')
    .select('*')
    .order('run_date', { ascending: false })
    .limit(30)

  return (
    <div>
      <h1 className="text-2xl font-serif text-text-primary mb-6">Run Logs</h1>

      <div className="space-y-3">
        {(runs ?? []).map((run) => (
          <details key={run.id} className="border border-border rounded-xl bg-surface group">
            <summary className="flex items-center gap-4 px-5 py-4 cursor-pointer list-none">
              <StatusDot status={run.status as RunStatus} />
              <span className="font-medium text-text-primary">{formatDate(run.run_date)}</span>
              <span className="text-sm text-text-secondary">{run.papers_fetched} papers fetched</span>
              {run.duration_ms && (
                <span className="text-sm text-text-muted ml-auto">{formatDuration(run.duration_ms)}</span>
              )}
            </summary>

            <div className="border-t border-border px-5 py-4 space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs text-text-muted mb-0.5">Started</p>
                  <p className="text-text-secondary">{formatDateTime(run.started_at)}</p>
                </div>
                {run.completed_at && (
                  <div>
                    <p className="text-xs text-text-muted mb-0.5">Completed</p>
                    <p className="text-text-secondary">{formatDateTime(run.completed_at)}</p>
                  </div>
                )}
                <div>
                  <p className="text-xs text-text-muted mb-0.5">Papers considered</p>
                  <p className="text-text-secondary font-mono">{run.papers_considered}</p>
                </div>
              </div>

              {run.error_message && (
                <div className="bg-red-50 rounded-lg p-3">
                  <p className="text-xs font-medium text-red-700 mb-1">
                    Error {run.error_node ? `in node: ${run.error_node}` : ''}
                  </p>
                  <p className="text-sm text-red-600 font-mono">{run.error_message}</p>
                </div>
              )}
            </div>
          </details>
        ))}

        {(runs ?? []).length === 0 && (
          <p className="text-center text-text-muted py-12">No runs logged yet</p>
        )}
      </div>
    </div>
  )
}
