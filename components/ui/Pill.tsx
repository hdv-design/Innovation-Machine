import { cn } from '@/lib/utils/cn'

interface PillProps {
  children: React.ReactNode
  className?: string
}

export function Pill({ children, className }: PillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-border px-3 py-1 text-xs text-text-secondary',
        className
      )}
    >
      {children}
    </span>
  )
}
