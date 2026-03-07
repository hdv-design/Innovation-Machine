import { Suspense } from 'react'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { PageContainer } from '@/components/layout/PageContainer'
import { OpportunityCard } from '@/components/feed/OpportunityCard'
import { OpportunityCardSkeleton } from '@/components/feed/OpportunityCardSkeleton'
import { FeedEmptyState } from '@/components/feed/FeedEmptyState'
import { Marquee } from '@/components/ui/marquee'
import { getOpportunities } from '@/lib/queries/opportunities'
import { formatDate } from '@/lib/utils/dates'

const STATS_ITEMS = [
  '47 opportunities scored',
  '12 blueprints generated',
  '3 prototypes live',
  'Mental wellness · Behavior change · Health design',
  'Peer-reviewed research only',
  'Updated daily',
]

export default function FeedPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen py-12">
        <PageContainer>
          {/* Page header */}
          <div className="mb-6">
            <p className="text-sm font-mono text-text-muted mb-2">{formatDate(new Date().toISOString().split('T')[0])}</p>
            <h1 className="text-3xl font-serif text-text-primary mb-2">Research-Backed Opportunities</h1>
            <p className="text-base text-text-secondary max-w-prose">
              Daily product opportunities distilled from peer-reviewed research in mental wellness, behavior change, and health design.
            </p>
          </div>

          {/* Stats ticker */}
          <div className="mb-8 -mx-4 border-y border-border py-2 bg-muted/40 overflow-hidden">
            <Marquee pauseOnHover repeat={3} className="[--duration:30s] [--gap:2rem] p-0">
              {STATS_ITEMS.map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-2 text-xs font-mono text-text-muted whitespace-nowrap px-4"
                >
                  <span className="inline-block h-1 w-1 rounded-full bg-brand-accent shrink-0" />
                  {item}
                </span>
              ))}
            </Marquee>
          </div>

          <Suspense fallback={<FeedSkeleton />}>
            <FeedContent />
          </Suspense>
        </PageContainer>
      </main>
      <SiteFooter />
    </>
  )
}

async function FeedContent() {
  const { items } = await getOpportunities()

  if (items.length === 0) {
    return <FeedEmptyState />
  }

  const [featured, ...rest] = items

  return (
    <div className="space-y-6">
      {/* Featured (today's pick) */}
      <OpportunityCard opportunity={featured} featured />

      {/* Rest of the feed */}
      {rest.length > 0 && (
        <>
          <div className="pt-4">
            <h2 className="text-sm font-medium uppercase tracking-wider text-text-muted mb-4">
              Previous Opportunities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {rest.map((opp) => (
                <OpportunityCard key={opp.id} opportunity={opp} />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

function FeedSkeleton() {
  return (
    <div className="space-y-6">
      <OpportunityCardSkeleton />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[...Array(4)].map((_, i) => (
          <OpportunityCardSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}
