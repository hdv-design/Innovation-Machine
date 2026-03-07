import { Suspense } from 'react'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { PageContainer } from '@/components/layout/PageContainer'
import { FeaturedOpportunity } from '@/components/feed/FeaturedOpportunity'
import { FeedGrid } from '@/components/feed/FeedGrid'
import { OpportunityCardSkeleton } from '@/components/feed/OpportunityCardSkeleton'
import { FeedEmptyState } from '@/components/feed/FeedEmptyState'
import { Marquee } from '@/components/ui/marquee'
import { getOpportunities } from '@/lib/queries/opportunities'
import { formatDate } from '@/lib/utils/dates'

const SIGNAL_ITEMS = [
  'Peer-reviewed research only',
  'Mental wellness + Behavior change + Health design',
  '6-dimension scoring model',
  'Updated daily via automated pipeline',
  'Research-to-app in one pipeline',
  'n8n orchestrated',
]

export default function FeedPage() {
  const today = new Date().toISOString().split('T')[0]

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen editorial-grain">
        {/* Editorial masthead */}
        <div className="border-b border-border">
          <PageContainer>
            <div className="py-10 md:py-14">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                {/* Left — headline block */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-block h-2 w-2 rounded-full bg-brand-primary" />
                    <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-text-muted">
                      Daily Intelligence Brief
                    </span>
                    <span className="text-[10px] font-mono text-text-muted/60">
                      {formatDate(today)}
                    </span>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-serif text-text-primary leading-[1.05] mb-3">
                    Research-Backed<br className="hidden sm:block" /> Opportunities
                  </h1>
                  <p className="text-base text-text-secondary max-w-md leading-relaxed">
                    Product opportunities distilled from peer-reviewed research in mental wellness, behavior change, and health design.
                  </p>
                </div>

                {/* Right — stats block */}
                <div className="flex gap-8 md:gap-10">
                  <StatBlock number="47" label="Opportunities Scored" />
                  <StatBlock number="12" label="Blueprints Generated" />
                  <StatBlock number="3" label="Prototypes Live" />
                </div>
              </div>
            </div>
          </PageContainer>
        </div>

        {/* Signal strip */}
        <div className="signal-strip py-2.5 overflow-hidden">
          <Marquee pauseOnHover repeat={3} className="[--duration:35s] [--gap:2.5rem] p-0">
            {SIGNAL_ITEMS.map((item) => (
              <span
                key={item}
                className="flex items-center gap-2.5 text-[11px] font-mono text-text-muted whitespace-nowrap px-1"
              >
                <span className="inline-block h-1 w-1 rounded-full bg-brand-accent/50 shrink-0" />
                {item}
              </span>
            ))}
          </Marquee>
        </div>

        {/* Feed content */}
        <PageContainer className="py-10 md:py-14">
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
  const { items, total } = await getOpportunities()

  if (items.length === 0) {
    return <FeedEmptyState />
  }

  const [featured, ...rest] = items

  return (
    <div className="space-y-12">
      {/* Featured opportunity — hero treatment */}
      <section>
        <FeaturedOpportunity opportunity={featured} />
      </section>

      {/* Previous opportunities */}
      {rest.length > 0 && (
        <section>
          <div className="editorial-rule mb-8">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-text-muted whitespace-nowrap">
              Previous Opportunities
              <span className="ml-2 text-text-muted/50">
                {rest.length} of {total - 1}
              </span>
            </span>
          </div>
          <FeedGrid opportunities={rest} />
        </section>
      )}
    </div>
  )
}

function StatBlock({ number, label }: { number: string; label: string }) {
  return (
    <div className="text-right md:text-left">
      <p className="text-2xl md:text-3xl font-serif text-text-primary leading-none">{number}</p>
      <p className="text-[10px] font-mono uppercase tracking-wider text-text-muted mt-1.5">{label}</p>
    </div>
  )
}

function FeedSkeleton() {
  return (
    <div className="space-y-12">
      {/* Featured skeleton */}
      <div className="rounded-2xl border border-border bg-surface overflow-hidden">
        <div className="h-[2px] bg-gradient-to-r from-brand-primary/20 via-border to-transparent" />
        <div className="grid grid-cols-1 lg:grid-cols-[1fr,340px]">
          <div className="p-8 md:p-10 lg:p-12 space-y-4">
            <div className="h-3 w-32 rounded bg-muted animate-pulse" />
            <div className="h-10 w-3/4 rounded bg-muted animate-pulse" />
            <div className="h-5 w-full rounded bg-muted animate-pulse" />
            <div className="space-y-2 pt-4">
              <div className="h-2 w-full rounded bg-muted animate-pulse" />
              <div className="h-2 w-full rounded bg-muted animate-pulse" />
              <div className="h-2 w-3/4 rounded bg-muted animate-pulse" />
              <div className="h-2 w-5/6 rounded bg-muted animate-pulse" />
            </div>
          </div>
          <div className="flex items-center justify-center p-12 border-t lg:border-t-0 lg:border-l border-border bg-muted/30">
            <div className="h-36 w-36 rounded-full bg-muted animate-pulse" />
          </div>
        </div>
      </div>

      {/* Grid skeleton */}
      <div>
        <div className="h-3 w-40 rounded bg-muted animate-pulse mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => (
            <OpportunityCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
