import { createClient } from '@/lib/supabase/server'

export const metadata = { title: 'Scoring Weights' }

const WEIGHT_LABELS: Record<string, string> = {
  weight_innovation: 'Innovation',
  weight_demand: 'Demand',
  weight_competition: 'Competition',
  weight_monetization: 'Monetization',
  weight_impact: 'Impact',
  weight_trend_alignment: 'Trend Alignment',
}

export default async function WeightsPage() {
  const supabase = await createClient()
  const { data } = await supabase
    .from('admin_settings')
    .select('weight_innovation, weight_demand, weight_competition, weight_monetization, weight_impact, weight_trend_alignment')
    .single()

  const weights = data ?? {}
  const total = Object.values(weights as Record<string, number>).reduce((sum, v) => sum + v, 0)

  return (
    <div>
      <h1 className="text-2xl font-serif text-text-primary mb-2">Scoring Weights</h1>
      <p className="text-sm text-text-secondary mb-6">
        How each dimension contributes to the composite Opportunity Score. Weights should sum to 1.0.
      </p>

      <div className="bg-surface border border-border rounded-xl overflow-hidden mb-4">
        <table className="w-full text-sm">
          <thead className="bg-muted border-b border-border">
            <tr>
              <th className="text-left px-5 py-3 text-xs font-medium uppercase tracking-wider text-text-muted">Dimension</th>
              <th className="text-left px-5 py-3 text-xs font-medium uppercase tracking-wider text-text-muted">Weight</th>
              <th className="text-left px-5 py-3 text-xs font-medium uppercase tracking-wider text-text-muted">% of Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {Object.entries(WEIGHT_LABELS).map(([key, label]) => {
              const value = (weights as Record<string, number>)[key] ?? 0
              const pct = total > 0 ? Math.round((value / total) * 100) : 0
              return (
                <tr key={key}>
                  <td className="px-5 py-3 text-text-primary">{label}</td>
                  <td className="px-5 py-3 font-mono text-text-secondary">{value.toFixed(3)}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-2 rounded-full bg-brand-light overflow-hidden w-24">
                        <div className="h-full bg-brand-primary rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs text-text-muted font-mono">{pct}%</span>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
          <tfoot className="border-t border-border bg-muted">
            <tr>
              <td className="px-5 py-2.5 text-xs font-medium text-text-secondary">Total</td>
              <td className="px-5 py-2.5 font-mono text-xs font-medium text-text-primary">{total.toFixed(3)}</td>
              <td className="px-5 py-2.5 text-xs text-text-muted">{total === 1 ? '✓ Sums to 1.0' : '⚠ Does not sum to 1.0'}</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <p className="text-xs text-text-muted">
        To update weights, modify the <code className="bg-muted px-1 rounded">admin_settings</code> table in Supabase. Changes take effect on the next n8n run.
      </p>
    </div>
  )
}
