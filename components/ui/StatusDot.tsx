import { cn } from '@/lib/utils/cn'
import type { RunStatus } from '@/lib/types'

interface StatusDotProps {
  status: RunStatus | 'pending'
  showLabel?: boolean
  className?: string
}

const STATUS_COLORS: Record<string, string> = {
  success: 'bg-emerald-500',
  failed: 'bg-red-500',
  partial: 'bg-amber-500',
  pending: 'bg-text-muted',
}

const STATUS_LABELS: Record<string, string> = {
  success: 'Success',
  failed: 'Failed',
  partial: 'Partial',
  pending: 'Pending',
}

export function StatusDot({ status, showLabel = false, className }: StatusDotProps) {
  return (
    <span className={cn('inline-flex items-center gap-1.5', className)}>
      <span className={cn('inline-block h-2 w-2 rounded-full', STATUS_COLORS[status])} />
      {showLabel && (
        <span className="text-sm text-text-secondary">{STATUS_LABELS[status]}</span>
      )}
    </span>
  )
}
