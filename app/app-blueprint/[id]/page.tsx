import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { PageContainer } from '@/components/layout/PageContainer'
import { FeatureList } from '@/components/blueprint/FeatureList'
import { UserPersona } from '@/components/blueprint/UserPersona'
import { TechStackDisplay } from '@/components/blueprint/TechStackDisplay'
import { MonetizationModel } from '@/components/blueprint/MonetizationModel'
import { MVPChecklist } from '@/components/blueprint/MVPChecklist'
import { Divider } from '@/components/ui/Divider'
import { createClient } from '@/lib/supabase/server'
import { getOpportunityById } from '@/lib/queries/opportunities'
import { getCurrentPrototype } from '@/lib/queries/prototypes'
import { PrototypeTeaser } from '@/components/prototype/PrototypeTeaser'
import type { AppBlueprint } from '@/lib/types'

interface Props {
  params: Promise<{ id: string }>
}

async function getBlueprint(opportunityId: string): Promise<AppBlueprint | null> {
  const supabase = await createClient()
  const { data } = await supabase
    .from('app_blueprints')
    .select('*')
    .eq('opportunity_id', opportunityId)
    .maybeSingle()

  if (!data) return null

  const row = data as Record<string, unknown>
  return {
    id: String(row.id),
    opportunityId: String(row.opportunity_id),
    appName: String(row.app_name),
    appTagline: String(row.app_tagline),
    coreFeatures: (row.core_features as AppBlueprint['coreFeatures']) ?? [],
    userPersonas: (row.user_personas as AppBlueprint['userPersonas']) ?? [],
    techStack: (row.tech_stack as AppBlueprint['techStack']) ?? {},
    monetizationModel: (row.monetization_model as AppBlueprint['monetizationModel']) ?? {
      type: '',
      priceTiers: [],
      rationale: '',
    },
    mvpChecklist: (row.mvp_checklist as AppBlueprint['mvpChecklist']) ?? [],
    goToMarket: String(row.go_to_market ?? ''),
    competitiveMoat: String(row.competitive_moat ?? ''),
    generatedBy: String(row.generated_by ?? 'n8n'),
    modelVersion: String(row.model_version ?? ''),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const bp = await getBlueprint(id)
  if (!bp) return { title: 'Blueprint Not Found' }
  return { title: `Blueprint: ${bp.appName}`, description: bp.appTagline }
}

export default async function AppBlueprintPage({ params }: Props) {
  const { id } = await params

  const [blueprint, opportunity, prototype] = await Promise.all([
    getBlueprint(id),
    getOpportunityById(id),
    getCurrentPrototype(id),
  ])

  if (!blueprint) {
    return (
      <>
        <SiteHeader />
        <main className="min-h-screen py-10">
          <PageContainer size="lg">
            <Link href={`/idea/${id}`} className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-text-secondary mb-6">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Opportunity
            </Link>
            <div className="py-20 text-center">
              <h1 className="text-2xl font-serif text-text-primary mb-2">Blueprint not generated yet</h1>
              <p className="text-base text-text-secondary">
                The app blueprint for this opportunity has not been generated. It may arrive with the next n8n run.
              </p>
            </div>
          </PageContainer>
        </main>
        <SiteFooter />
      </>
    )
  }

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen py-10">
        <PageContainer size="lg">
          {/* Back link */}
          <Link
            href={`/idea/${id}`}
            className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-text-secondary transition-colors mb-6"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            {opportunity ? `Back to: ${opportunity.title}` : 'Back to Opportunity'}
          </Link>

          {/* Blueprint header */}
          <div className="bg-brand-light border border-brand-primary/20 rounded-xl p-6 mb-8">
            <p className="text-xs font-medium uppercase tracking-wider text-brand-primary mb-2">App Blueprint</p>
            <h1 className="text-3xl font-serif text-text-primary mb-1">{blueprint.appName}</h1>
            <p className="text-lg text-text-secondary">{blueprint.appTagline}</p>
          </div>

          {/* Core Features */}
          <section className="mb-10">
            <h2 className="text-xl font-serif text-text-primary mb-4">Core Features</h2>
            <FeatureList features={blueprint.coreFeatures} />
          </section>
          <Divider className="my-8" />

          {/* Target User */}
          {blueprint.userPersonas.length > 0 && (
            <>
              <section className="mb-10">
                <h2 className="text-xl font-serif text-text-primary mb-4">Target User{blueprint.userPersonas.length > 1 ? 's' : ''}</h2>
                <UserPersona personas={blueprint.userPersonas} />
              </section>
              <Divider className="my-8" />
            </>
          )}

          {/* Tech Stack */}
          {(blueprint.techStack.frontend || blueprint.techStack.backend) && (
            <>
              <section className="mb-10">
                <h2 className="text-xl font-serif text-text-primary mb-4">Recommended Tech Stack</h2>
                <TechStackDisplay techStack={blueprint.techStack} />
              </section>
              <Divider className="my-8" />
            </>
          )}

          {/* Monetization */}
          {blueprint.monetizationModel?.type && (
            <>
              <section className="mb-10">
                <h2 className="text-xl font-serif text-text-primary mb-4">Monetization Model</h2>
                <MonetizationModel model={blueprint.monetizationModel} />
              </section>
              <Divider className="my-8" />
            </>
          )}

          {/* MVP Checklist */}
          {blueprint.mvpChecklist.length > 0 && (
            <>
              <section className="mb-10">
                <h2 className="text-xl font-serif text-text-primary mb-2">MVP Checklist</h2>
                <p className="text-sm text-text-secondary mb-4">What needs to be true before you launch v1.</p>
                <MVPChecklist items={blueprint.mvpChecklist} />
              </section>
              <Divider className="my-8" />
            </>
          )}

          {/* Go-to-market */}
          {blueprint.goToMarket && (
            <>
              <section className="mb-10">
                <h2 className="text-xl font-serif text-text-primary mb-3">Go-to-Market Strategy</h2>
                <p className="text-base text-text-secondary leading-relaxed">{blueprint.goToMarket}</p>
              </section>
              <Divider className="my-8" />
            </>
          )}

          {/* Competitive moat */}
          {blueprint.competitiveMoat && (
            <>
              <section className="mb-10">
                <h2 className="text-xl font-serif text-text-primary mb-3">Competitive Moat</h2>
                <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5">
                  <p className="text-base text-indigo-900 leading-relaxed">{blueprint.competitiveMoat}</p>
                </div>
              </section>
              <Divider className="my-8" />
            </>
          )}

          {/* Prototype teaser */}
          <PrototypeTeaser
            opportunityId={id}
            hasPrototype={!!prototype}
            appName={blueprint.appName}
          />
        </PageContainer>
      </main>
      <SiteFooter />
    </>
  )
}
