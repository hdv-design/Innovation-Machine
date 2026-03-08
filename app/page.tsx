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
      <main className="min-h-screen relative overflow-hidden">
        {/* Ambient glow blobs */}
        <div className="ambient-glow ambient-glow-1" />
        <div className="ambient-glow ambient-glow-2" />
        <div className="ambient-glow ambient-glow-3" />

        {/* Masthead */}
        <div className="relative z-10 border-b border-white/[0.06]">
          <PageContainer>
            <div className="py-12 md:py-16">
              <div className="flex items-center gap-3 mb-5">
                <div className="iridescent-dot" />
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-text-muted">
                  Innovation Machine
                </span>
                <span className="text-[10px] font-mono text-text-muted/40">
                  {formatDate(today)}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-[1.05] mb-4 tracking-tight">
                Research to Product
              </h1>
              <p className="text-base md:text-lg text-text-secondary max-w-xl leading-relaxed">
                Each prototype below was generated from a peer-reviewed study. Click any to explore the research, scoring, and live prototype.
              </p>
            </div>
          </PageContainer>
        </div>

        {/* Signal strip */}
        <div className="relative z-10 border-b border-white/[0.04] py-2.5 overflow-hidden bg-white/[0.01]">
          <Marquee pauseOnHover repeat={3} className="[--duration:35s] [--gap:2.5rem] p-0">
            {SIGNAL_ITEMS.map((item) => (
              <span
                key={item}
                className="flex items-center gap-2.5 text-[11px] font-mono text-text-muted/70 whitespace-nowrap px-1"
              >
                <span className="inline-block h-1 w-1 rounded-full bg-white/20 shrink-0" />
                {item}
              </span>
            ))}
          </Marquee>
        </div>

        {/* Gallery */}
        <div className="relative z-10">
          <PageContainer className="py-10 md:py-14">
            <Suspense fallback={<GallerySkeleton />}>
              <GalleryContent />
            </Suspense>
          </PageContainer>
        </div>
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
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="glass-card rounded-2xl overflow-hidden">
          <div className="aspect-[4/3] skeleton-glass" />
          <div className="p-5 space-y-3">
            <div className="flex justify-between">
              <div className="h-3 w-20 rounded skeleton-glass" />
              <div className="h-5 w-8 rounded-full skeleton-glass" />
            </div>
            <div className="h-5 w-3/4 rounded skeleton-glass" />
            <div className="h-4 w-full rounded skeleton-glass" />
            <div className="flex gap-1.5">
              <div className="h-5 w-16 rounded-full skeleton-glass" />
              <div className="h-5 w-14 rounded-full skeleton-glass" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
