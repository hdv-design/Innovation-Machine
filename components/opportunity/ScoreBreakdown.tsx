import type { ScoreValues, ScoreRationales } from '@/lib/types'
import { ScoreGrid } from '@/components/scores/ScoreGrid'

interface ScoreBreakdownProps {
  scores: ScoreValues
  rationales: ScoreRationales
}

export function ScoreBreakdown({ scores, rationales }: ScoreBreakdownProps) {
  return (
    <section>
      <h2 className="text-2xl font-serif text-text-primary mb-1">Market Signal Breakdown</h2>
      <p className="text-sm text-text-secondary mb-6">
        Click "Why?" on any dimension to see the rationale. Scores are independent and modular.
      </p>
      <ScoreGrid scores={scores} rationales={rationales} />
    </section>
  )
}
