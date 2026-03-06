import type { TechStackData } from '@/lib/types'
import { Badge } from '@/components/ui/Badge'

interface TechStackDisplayProps {
  techStack: TechStackData
}

const LAYER_LABELS: Partial<Record<keyof TechStackData, string>> = {
  frontend: 'Frontend',
  backend: 'Backend',
  ml: 'ML / AI',
  infra: 'Infrastructure',
}

export function TechStackDisplay({ techStack }: TechStackDisplayProps) {
  const layers = (Object.keys(LAYER_LABELS) as Array<keyof typeof LAYER_LABELS>).filter(
    (k) => techStack[k]
  )

  return (
    <div className="space-y-3">
      {layers.map((layer) => (
        <div key={layer} className="flex items-center gap-3">
          <span className="text-sm text-text-muted min-w-[100px]">{LAYER_LABELS[layer]}</span>
          <span className="text-sm font-medium text-text-primary">{techStack[layer]}</span>
        </div>
      ))}
      {techStack.integrations && techStack.integrations.length > 0 && (
        <div className="flex items-start gap-3">
          <span className="text-sm text-text-muted min-w-[100px]">Integrations</span>
          <div className="flex flex-wrap gap-1.5">
            {techStack.integrations.map((int) => (
              <Badge key={int} variant="muted">{int}</Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
