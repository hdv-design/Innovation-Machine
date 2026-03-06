import { formatDate, isToday } from '@/lib/utils/dates'
import { cn } from '@/lib/utils/cn'

interface DailyLabelProps {
  date: string
  className?: string
}

export function DailyLabel({ date, className }: DailyLabelProps) {
  const today = isToday(date)

  return (
    <div className={cn('flex items-center gap-2', className)}>
      {today && (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-2.5 py-0.5 text-xs font-medium text-brand-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
          Today
        </span>
      )}
      <span className="text-xs text-text-muted font-mono">{formatDate(date)}</span>
    </div>
  )
}
