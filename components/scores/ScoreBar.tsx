import { getScoreColor } from '@/lib/utils/scores'
import { cn } from '@/lib/utils/cn'

interface ScoreBarProps {
  value: number
  label?: string
  className?: string
  width?: 'full' | 'fixed'
}

export function ScoreBar({ value, label, className, width = 'full' }: ScoreBarProps) {
  const { hex } = getScoreColor(value)

  return (
    <div className={cn('flex items-center gap-3', className)}>
      {label && (
        <span className="text-sm text-text-secondary min-w-[110px] shrink-0">{label}</span>
      )}
      <div className={cn('relative h-2 rounded-full bg-muted overflow-hidden', width === 'full' ? 'flex-1' : 'w-60')}>
        <div
          className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
          style={{ width: `${value}%`, backgroundColor: hex }}
        />
      </div>
      <span className="font-mono text-sm font-medium tabular-nums min-w-[28px] text-right" style={{ color: hex }}>
        {value}
      </span>
    </div>
  )
}
