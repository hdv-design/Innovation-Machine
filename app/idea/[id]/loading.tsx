import { Skeleton } from '@/components/ui/Skeleton'
import { PageContainer } from '@/components/layout/PageContainer'
import { SiteHeader } from '@/components/layout/SiteHeader'

export default function Loading() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen py-10">
        <PageContainer size="lg">
          <Skeleton className="h-4 w-24 mb-6" />
          <div className="flex justify-between gap-10 py-8">
            <div className="flex-1 space-y-4">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-5/6" />
            </div>
            <Skeleton className="h-36 w-36 rounded-full shrink-0" />
          </div>
          <Skeleton className="h-px w-full my-8" />
          <div className="space-y-4">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </PageContainer>
      </main>
    </>
  )
}
