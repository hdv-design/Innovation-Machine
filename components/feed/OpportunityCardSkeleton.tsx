import { Skeleton } from '@/components/ui/Skeleton'

export function OpportunityCardSkeleton() {
  return (
    <div className="bg-surface border border-border rounded-xl p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-3">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <div className="space-y-2 pt-2">
            <Skeleton className="h-2 w-full" />
            <Skeleton className="h-2 w-full" />
            <Skeleton className="h-2 w-full" />
          </div>
        </div>
        <Skeleton className="h-16 w-16 rounded-full shrink-0" />
      </div>
      <Skeleton className="h-3 w-full mt-4" />
    </div>
  )
}
