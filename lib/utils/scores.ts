import type { ScoreTier, ScoreDimensionKey } from '@/lib/types'

// ============================================================
// TIER THRESHOLDS
// ============================================================

export function getScoreTier(value: number): ScoreTier {
  if (value <= 40) return 'low'
  if (value <= 65) return 'moderate'
  if (value <= 80) return 'strong'
  return 'exceptional'
}

// ============================================================
// COLORS
// ============================================================

export const SCORE_TIER_COLORS: Record<ScoreTier, { text: string; bg: string; hex: string }> = {
  low: { text: 'text-red-400', bg: 'bg-red-400/15', hex: '#F87171' },
  moderate: { text: 'text-amber-400', bg: 'bg-amber-400/15', hex: '#FBBF24' },
  strong: { text: 'text-emerald-400', bg: 'bg-emerald-400/15', hex: '#34D399' },
  exceptional: { text: 'text-indigo-400', bg: 'bg-indigo-400/15', hex: '#818CF8' },
}

export function getScoreColor(value: number): { text: string; bg: string; hex: string } {
  return SCORE_TIER_COLORS[getScoreTier(value)]
}

// ============================================================
// LABELS
// ============================================================

export const SCORE_DIMENSION_LABELS: Record<ScoreDimensionKey, string> = {
  innovation: 'Innovation',
  demand: 'Demand',
  competition: 'Competition',
  monetization: 'Monetization',
  impact: 'Impact',
  trendAlignment: 'Trend Alignment',
  composite: 'Opportunity Score',
}

export const SCORE_DIMENSION_DESCRIPTIONS: Record<ScoreDimensionKey, string> = {
  innovation: 'How novel the idea is relative to existing solutions',
  demand: 'Evidence of real market need and urgency',
  competition: 'Density and strength of competition — lower score means less competition',
  monetization: 'Clarity and viability of a revenue model',
  impact: 'Potential scale of positive outcome',
  trendAlignment: 'Alignment with current directional momentum',
  composite: 'Weighted combination of all six dimensions',
}

export const COMPETITION_NOTE =
  'For Competition, a higher score means less competition (more opportunity).'

// ============================================================
// ORDERED DIMENSIONS (for display — composite last)
// ============================================================

export const SCORE_DIMENSIONS: ScoreDimensionKey[] = [
  'innovation',
  'demand',
  'competition',
  'monetization',
  'impact',
  'trendAlignment',
]

// ============================================================
// SVG ARC HELPERS FOR ScoreRing
// ============================================================

/**
 * Generates SVG arc path data for a score ring.
 * Returns { d, strokeColor } for the filled arc.
 */
export function getScoreRingArc(
  value: number,
  cx: number,
  cy: number,
  r: number
): { d: string; strokeColor: string } {
  const pct = Math.min(Math.max(value, 0), 100) / 100
  const startAngle = -Math.PI / 2 // 12 o'clock
  const endAngle = startAngle + pct * 2 * Math.PI

  const x1 = cx + r * Math.cos(startAngle)
  const y1 = cy + r * Math.sin(startAngle)
  const x2 = cx + r * Math.cos(endAngle)
  const y2 = cy + r * Math.sin(endAngle)
  const largeArc = pct > 0.5 ? 1 : 0

  const d =
    pct >= 1
      ? // Full circle: draw two arcs
        `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.001} ${cy - r} Z`
      : pct === 0
        ? ''
        : `M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}`

  const strokeColor = getScoreColor(value).hex
  return { d, strokeColor }
}
