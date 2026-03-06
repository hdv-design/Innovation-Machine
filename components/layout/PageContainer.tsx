import { cn } from '@/lib/utils/cn'

interface PageContainerProps {
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const sizes = {
  sm: 'max-w-2xl',
  md: 'max-w-3xl',
  lg: 'max-w-4xl',
  xl: 'max-w-content',
}

export function PageContainer({ children, size = 'xl', className }: PageContainerProps) {
  return (
    <div className={cn('mx-auto w-full px-6 md:px-10', sizes[size], className)}>
      {children}
    </div>
  )
}
