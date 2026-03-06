import { cn } from '@/lib/utils/cn'

interface LabelProps {
  children: React.ReactNode
  className?: string
  as?: 'span' | 'label' | 'p'
}

export function Label({ children, className, as: Tag = 'span' }: LabelProps) {
  return (
    <Tag
      className={cn(
        'text-xs font-medium uppercase tracking-wider text-text-muted',
        className
      )}
    >
      {children}
    </Tag>
  )
}
