import { cn } from '@/lib/utils/cn'

interface ProseProps {
  children: React.ReactNode
  className?: string
}

export function Prose({ children, className }: ProseProps) {
  return (
    <div
      className={cn(
        'text-base text-text-secondary leading-relaxed',
        '[&_p]:mb-4 [&_p:last-child]:mb-0',
        '[&_strong]:text-text-primary [&_strong]:font-semibold',
        className
      )}
    >
      {children}
    </div>
  )
}
