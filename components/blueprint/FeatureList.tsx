import type { FeatureItem, FeaturePriority } from '@/lib/types'
import { Badge } from '@/components/ui/Badge'

const PRIORITY_VARIANTS: Record<FeaturePriority, 'error' | 'warning' | 'muted'> = {
  'must-have': 'error',
  'should-have': 'warning',
  'nice-to-have': 'muted',
}

const PRIORITY_LABELS: Record<FeaturePriority, string> = {
  'must-have': 'Must-have',
  'should-have': 'Should-have',
  'nice-to-have': 'Nice-to-have',
}

const PRIORITY_ORDER: FeaturePriority[] = ['must-have', 'should-have', 'nice-to-have']

interface FeatureListProps {
  features: FeatureItem[]
}

export function FeatureList({ features }: FeatureListProps) {
  const grouped = PRIORITY_ORDER.reduce<Record<FeaturePriority, FeatureItem[]>>(
    (acc, p) => ({ ...acc, [p]: features.filter((f) => f.priority === p) }),
    { 'must-have': [], 'should-have': [], 'nice-to-have': [] }
  )

  return (
    <div className="space-y-6">
      {PRIORITY_ORDER.map((priority) => {
        const items = grouped[priority]
        if (items.length === 0) return null
        return (
          <div key={priority}>
            <div className="flex items-center gap-2 mb-3">
              <Badge variant={PRIORITY_VARIANTS[priority]}>{PRIORITY_LABELS[priority]}</Badge>
              <span className="text-xs text-text-muted">{items.length} feature{items.length !== 1 ? 's' : ''}</span>
            </div>
            <div className="space-y-2">
              {items.map((feature, i) => (
                <div key={i} className="flex gap-3 bg-muted rounded-lg p-4">
                  <div className="h-1.5 w-1.5 rounded-full bg-text-muted mt-2 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-text-primary">{feature.name}</p>
                    <p className="text-sm text-text-secondary mt-0.5">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
