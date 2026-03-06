import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { PageContainer } from '@/components/layout/PageContainer'
import { Divider } from '@/components/ui/Divider'
import { PrototypeFrame } from '@/components/prototype/PrototypeFrame'
import { GeneratePrototypeButton } from '@/components/prototype/GeneratePrototypeButton'
import { RefinePrototypePanel } from '@/components/prototype/RefinePrototypePanel'
import { PrototypeVersionHistory } from '@/components/prototype/PrototypeVersionHistory'
import { createServiceClient } from '@/lib/supabase/server'
import { getOpportunityById } from '@/lib/queries/opportunities'
import { getCurrentPrototype, getPrototypeHistory } from '@/lib/queries/prototypes'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const opportunity = await getOpportunityById(id)
  if (!opportunity) return { title: 'Prototype Not Found' }
  return {
    title: `Prototype: ${opportunity.title}`,
    description: opportunity.tagline,
  }
}

export default async function PrototypePage({ params }: Props) {
  const { id } = await params

  // Parallel data fetches
  const [opportunity, prototype, history] = await Promise.all([
    getOpportunityById(id),
    getCurrentPrototype(id),
    getPrototypeHistory(id, 5),
  ])

  if (!opportunity) notFound()

  // Get blueprint name for display
  const service = await createServiceClient()
  const { data: bpRow } = await service
    .from('app_blueprints')
    .select('app_name')
    .eq('opportunity_id', id)
    .maybeSingle()

  const appName = bpRow?.app_name ?? opportunity.title
  const hasBlueprint = !!bpRow

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen py-10">
        <PageContainer size="lg">
          {/* Breadcrumb navigation */}
          <nav className="flex items-center gap-2 text-sm text-text-muted mb-6">
            <Link href="/" className="hover:text-text-secondary transition-colors">Feed</Link>
            <span>/</span>
            <Link href={`/idea/${id}`} className="hover:text-text-secondary transition-colors truncate max-w-[200px]">
              {opportunity.title}
            </Link>
            {hasBlueprint && (
              <>
                <span>/</span>
                <Link href={`/app-blueprint/${id}`} className="hover:text-text-secondary transition-colors">
                  Blueprint
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-text-primary font-medium">Prototype</span>
          </nav>

          {/* Page header */}
          <div className="mb-8">
            <p className="text-xs font-medium uppercase tracking-wider text-brand-primary mb-2">
              Interactive Prototype
            </p>
            <h1 className="text-3xl font-serif text-text-primary mb-1">{appName}</h1>
            <p className="text-base text-text-secondary">{opportunity.tagline}</p>
          </div>

          {prototype ? (
            <div className="space-y-8">
              <PrototypeFrame html={prototype.html} appName={appName} />

              <Divider />

              {history.length > 1 && (
                <PrototypeVersionHistory
                  versions={history}
                  currentVersion={prototype.version}
                />
              )}

              <RefinePrototypePanel
                prototypeId={prototype.id}
                currentVersion={prototype.version}
              />
            </div>
          ) : (
            <div className="py-20 text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-2">
                <svg className="h-8 w-8 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-xl font-serif text-text-primary">No prototype yet</h2>
              <p className="text-sm text-text-secondary max-w-sm mx-auto">
                {hasBlueprint
                  ? 'A blueprint exists for this opportunity. Generate a clickable prototype below.'
                  : 'A blueprint is required before a prototype can be generated.'}
              </p>
              {hasBlueprint && (
                <div className="pt-2">
                  <GeneratePrototypeButton opportunityId={id} />
                </div>
              )}
            </div>
          )}
        </PageContainer>
      </main>
      <SiteFooter />
    </>
  )
}
