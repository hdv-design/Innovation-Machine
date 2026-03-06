'use client'

import { useState } from 'react'
import { ScoreBar } from './ScoreBar'
import { SCORE_DIMENSION_LABELS, SCORE_DIMENSION_DESCRIPTIONS, COMPETITION_NOTE } from '@/lib/utils/scores'
import type { ScoreDimensionKey } from '@/lib/types'
import { cn } from '@/lib/utils/cn'

interface ScoreDimensionProps {
  dimensionKey: ScoreDimensionKey
  value: number
  rationale?: string
  className?: string
}

export function ScoreDimension({ dimensionKey, value, rationale, className }: ScoreDimensionProps) {
  const [expanded, setExpanded] = useState(false)
  const label = SCORE_DIMENSION_LABELS[dimensionKey]
  const description = SCORE_DIMENSION_DESCRIPTIONS[dimensionKey]
  const isCompetition = dimensionKey === 'competition'

  return (
    <div className={cn('py-3', className)}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-text-primary">{label}</span>
          {isCompetition && (
            <span className="text-xs text-text-muted">(higher = less competition)</span>
          )}
        </div>
        {rationale && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-text-muted hover:text-text-secondary transition-colors ml-4"
          >
            {expanded ? 'Hide' : 'Why?'}
          </button>
        )}
      </div>
      <ScoreBar value={value} />
      {expanded && rationale && (
        <p className="mt-2 text-sm text-text-secondary leading-relaxed bg-muted rounded-lg px-3 py-2">
          {rationale}
        </p>
      )}
      {!expanded && (
        <p className="mt-1 text-xs text-text-muted">{description}</p>
      )}
    </div>
  )
}
