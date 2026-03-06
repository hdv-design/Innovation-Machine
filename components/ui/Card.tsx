import { cn } from '@/lib/utils/cn'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        'bg-surface rounded-xl border border-border p-6',
        hover && 'transition-shadow hover:shadow-md hover:border-text-muted',
        className
      )}
    >
      {children}
    </div>
  )
}

export function CardSection({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('py-4 first:pt-0 last:pb-0', className)}>{children}</div>
}
