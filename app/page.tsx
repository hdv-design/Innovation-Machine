import { Suspense } from 'react'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { PageContainer } from '@/components/layout/PageContainer'
import { PrototypeGallery } from '@/components/feed/PrototypeGallery'
import { FeedEmptyState } from '@/components/feed/FeedEmptyState'
import { Marquee } from '@/components/ui/marquee'
import { getOpportunitiesWithPrototypes } from '@/lib/queries/opportunities'
import { formatDate } from '@/lib/utils/dates'

const SIGNAL_ITEMS = [
  'Peer-reviewed research only',
  'Mental wellness + Behavior change + Health design',
  '6-dimension scoring model',
  'Updated daily via automated pipeline',
  'Research-to-app in one pipeline',
  'n8n orchestrated',
]

export default function HomePage() {
  const today = new Date().toISOString().split('T')[0]

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen editorial-grain">
        {/* Masthead */}
        <div className="border-b border-border">
          <PageContainer>
            <div className="py-10 md:py-14">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-block h-2 w-2 rounded-full bg-brand-primary" />
                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-text-muted">
                    Innovation Machine
                  </span>
                  <span className="text-[10px] font-mono text-text-muted/60">
                    {formatDate(today)}
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-serif text-text-primary leading-[1.05] mb-3">
                  Research to Product
                </h1>
                <p className="text-base text-text-secondary max-w-lg leading-relaxed">
                  Each prototype below was generated from a peer-reviewed study. Click any to explore the research, scoring, and live prototype.
                </p>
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

        {/* Gallery */}
        <PageContainer className="py-10 md:py-14">
          <Suspense fallback={<GallerySkeleton />}>
            <GalleryContent />
          </Suspense>
        </PageContainer>
      </main>
      <SiteFooter />
    </>
  )
}

async function GalleryContent() {
  const { items } = await getOpportunitiesWithPrototypes()

  if (items.length === 0) {
    return <FeedEmptyState />
  }

  return <PrototypeGallery items={items} />
}

function GallerySkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="rounded-xl border border-border bg-surface overflow-hidden">
          <div className="aspect-[4/3] bg-muted animate-pulse" />
          <div className="p-5 space-y-3">
            <div className="flex justify-between">
              <div className="h-3 w-20 rounded bg-muted animate-pulse" />
              <div className="h-5 w-8 rounded-full bg-muted animate-pulse" />
            </div>
            <div className="h-5 w-3/4 rounded bg-muted animate-pulse" />
            <div className="h-4 w-full rounded bg-muted animate-pulse" />
            <div className="flex gap-1.5">
              <div className="h-5 w-16 rounded-full bg-muted animate-pulse" />
              <div className="h-5 w-14 rounded-full bg-muted animate-pulse" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
