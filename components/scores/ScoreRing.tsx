'use client'

import { getScoreColor, getScoreTier, getScoreRingArc } from '@/lib/utils/scores'
import { cn } from '@/lib/utils/cn'
import { NumberTicker } from '@/components/ui/number-ticker'

interface ScoreRingProps {
  value: number
  size?: 'sm' | 'md' | 'lg'
  className?: string
  showLabel?: boolean
  label?: string
}

const SIZES = {
  sm: { diameter: 64, strokeWidth: 6, fontSize: 'text-sm' },
  md: { diameter: 100, strokeWidth: 8, fontSize: 'text-lg' },
  lg: { diameter: 140, strokeWidth: 10, fontSize: 'text-2xl' },
}

export function ScoreRing({ value, size = 'md', className, showLabel = false, label }: ScoreRingProps) {
  const { diameter, strokeWidth, fontSize } = SIZES[size]
  const r = (diameter - strokeWidth) / 2
  const cx = diameter / 2
  const cy = diameter / 2
  const circumference = 2 * Math.PI * r
  const pct = Math.min(Math.max(value, 0), 100) / 100
  const dashOffset = circumference * (1 - pct)
  const { hex } = getScoreColor(value)
  const tier = getScoreTier(value)

  return (
    <div className={cn('inline-flex flex-col items-center gap-1', className)}>
      <div className="relative" style={{ width: diameter, height: diameter }}>
        <svg width={diameter} height={diameter} className="-rotate-90">
          {/* Track */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="#E8E4DF"
            strokeWidth={strokeWidth}
          />
          {/* Progress arc */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={hex}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />
        </svg>
        {/* Value label in center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <NumberTicker
            value={value}
            className={cn('font-mono font-medium', fontSize)}
            style={{ color: hex }}
          />
        </div>
      </div>
      {showLabel && label && (
        <span className="text-xs text-text-muted capitalize">{tier}</span>
      )}
    </div>
  )
}
