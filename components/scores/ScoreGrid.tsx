import { ScoreDimension } from './ScoreDimension'
import { SCORE_DIMENSIONS } from '@/lib/utils/scores'
import type { ScoreValues, ScoreRationales } from '@/lib/types'
import { cn } from '@/lib/utils/cn'

interface ScoreGridProps {
  scores: ScoreValues
  rationales?: Partial<ScoreRationales>
  className?: string
}

export function ScoreGrid({ scores, rationales, className }: ScoreGridProps) {
  return (
    <div className={cn('grid grid-cols-1 sm:grid-cols-2 gap-x-8 divide-y divide-border sm:divide-y-0', className)}>
      {SCORE_DIMENSIONS.map((key) => (
        <ScoreDimension
          key={key}
          dimensionKey={key}
          value={scores[key]}
          rationale={rationales?.[key]}
        />
      ))}
    </div>
  )
}
