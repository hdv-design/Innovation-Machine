import type { MonetizationModelData } from '@/lib/types'
import { Badge } from '@/components/ui/Badge'

interface MonetizationModelProps {
  model: MonetizationModelData
}

export function MonetizationModel({ model }: MonetizationModelProps) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Badge variant="brand">{model.type}</Badge>
      </div>

      {model.priceTiers.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          {model.priceTiers.map((tier, i) => (
            <div key={i} className="border border-border rounded-xl p-4 bg-surface">
              <p className="text-sm font-semibold text-text-primary mb-1">{tier.tier}</p>
              <p className="text-2xl font-mono font-medium text-text-primary">
                ${tier.priceUsd}
                {tier.description && (
                  <span className="text-sm text-text-muted font-sans font-normal">/{tier.description}</span>
                )}
              </p>
              <p className="text-xs text-text-secondary mt-2">{tier.features}</p>
            </div>
          ))}
        </div>
      )}

      <div className="bg-muted rounded-lg p-4">
        <p className="text-sm text-text-secondary leading-relaxed">{model.rationale}</p>
      </div>
    </div>
  )
}
