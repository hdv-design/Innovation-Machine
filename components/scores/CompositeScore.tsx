import { ScoreRing } from './ScoreRing'
import { getScoreTier, SCORE_TIER_COLORS } from '@/lib/utils/scores'
import { cn } from '@/lib/utils/cn'

interface CompositeScoreProps {
  value: number
  rationale?: string
  size?: 'sm' | 'md' | 'lg'
  showRationale?: boolean
  className?: string
}

const TIER_LABELS = {
  low: 'Low',
  moderate: 'Moderate',
  strong: 'Strong',
  exceptional: 'Exceptional',
}

export function CompositeScore({
  value,
  rationale,
  size = 'md',
  showRationale = false,
  className,
}: CompositeScoreProps) {
  const tier = getScoreTier(value)
  const colors = SCORE_TIER_COLORS[tier]

  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      <ScoreRing value={value} size={size} />
      <div className="text-center">
        <span className={cn('text-xs font-medium rounded-full px-2 py-0.5', colors.bg, colors.text)}>
          {TIER_LABELS[tier]}
        </span>
        <p className="text-xs text-text-muted mt-1">Opportunity Score</p>
      </div>
      {showRationale && rationale && (
        <p className="text-sm text-text-secondary text-center max-w-xs leading-relaxed">
          {rationale}
        </p>
      )}
    </div>
  )
}
