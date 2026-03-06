import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { PageContainer } from '@/components/layout/PageContainer'
import { OpportunityHero } from '@/components/opportunity/OpportunityHero'
import { ResearchPayload } from '@/components/opportunity/ResearchPayload'
import { ScoreBreakdown } from '@/components/opportunity/ScoreBreakdown'
import { RiskSection } from '@/components/opportunity/RiskSection'
import { ProofPlan } from '@/components/opportunity/ProofPlan'
import { BlueprintTeaser } from '@/components/opportunity/BlueprintTeaser'
import { PrototypeTeaser } from '@/components/prototype/PrototypeTeaser'
import { Divider } from '@/components/ui/Divider'
import { getOpportunityWithBlueprint } from '@/lib/queries/opportunities'
import { getCurrentPrototype } from '@/lib/queries/prototypes'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const result = await getOpportunityWithBlueprint(id)
  if (!result) return { title: 'Not Found' }
  return {
    title: result.title,
    description: result.tagline,
  }
}

export default async function OpportunityDetailPage({ params }: Props) {
  const { id } = await params
  const [result, prototype] = await Promise.all([
    getOpportunityWithBlueprint(id),
    getCurrentPrototype(id),
  ])

  if (!result) notFound()

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen py-10">
        <PageContainer size="lg">
          {/* Back link */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-text-secondary transition-colors mb-6"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Feed
          </Link>

          {/* Hero */}
          <OpportunityHero opportunity={result} />
          <Divider className="my-8" />

          {/* Product description */}
          <section className="mb-8">
            <h2 className="text-2xl font-serif text-text-primary mb-4">The Opportunity</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-text-muted mb-2">Target User</p>
                <p className="text-sm text-text-secondary">{result.targetUser}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-text-muted mb-2">Problem</p>
                <p className="text-sm text-text-secondary">{result.problemStatement}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-text-muted mb-2">Solution</p>
                <p className="text-sm text-text-secondary">{result.proposedSolution}</p>
              </div>
            </div>
            {result.description && (
              <div className="mt-6">
                <p className="text-base text-text-secondary leading-relaxed">{result.description}</p>
              </div>
            )}
          </section>
          <Divider className="my-8" />

          {/* Research source */}
          {result.paper && (
            <>
              <ResearchPayload paper={result.paper} />
              <Divider className="my-8" />
            </>
          )}

          {/* Score breakdown */}
          <ScoreBreakdown scores={result.scores} rationales={result.rationales} />
          <Divider className="my-8" />

          {/* Risk */}
          <RiskSection riskConsiderations={result.riskConsiderations} />
          <Divider className="my-8" />

          {/* Proof plan */}
          <ProofPlan proofPlan={result.proofPlan} />
          <Divider className="my-8" />

          {/* Blueprint teaser */}
          <BlueprintTeaser
            opportunityId={result.id}
            hasBlueprint={!!result.blueprint}
            appName={result.blueprint?.appName}
          />

          {result.blueprint && (
            <>
              <Divider className="my-8" />
              <PrototypeTeaser
                opportunityId={result.id}
                hasPrototype={!!prototype}
                appName={result.blueprint.appName}
              />
            </>
          )}
        </PageContainer>
      </main>
      <SiteFooter />
    </>
  )
}
