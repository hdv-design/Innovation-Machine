import { createClient } from '@/lib/supabase/server'
import type { Opportunity, ResearchPaper, AppBlueprint, AppPrototype } from '@/lib/types'

export interface OpportunityWithPrototype extends Opportunity {
  prototype: AppPrototype | null
  blueprintAppName: string | null
}

function mapRow(row: Record<string, unknown>): Opportunity {
  const scores = {
    innovation: Number(row.score_innovation),
    demand: Number(row.score_demand),
    competition: Number(row.score_competition),
    monetization: Number(row.score_monetization),
    impact: Number(row.score_impact),
    trendAlignment: Number(row.score_trend_alignment),
    composite: Number(row.score_composite),
  }
  const rationales = {
    innovation: String(row.rationale_innovation ?? ''),
    demand: String(row.rationale_demand ?? ''),
    competition: String(row.rationale_competition ?? ''),
    monetization: String(row.rationale_monetization ?? ''),
    impact: String(row.rationale_impact ?? ''),
    trendAlignment: String(row.rationale_trend_alignment ?? ''),
    composite: String(row.rationale_composite ?? ''),
  }

  const paper = row.research_papers
    ? mapPaperRow(row.research_papers as Record<string, unknown>)
    : undefined

  return {
    id: String(row.id),
    paperId: String(row.paper_id),
    runId: row.run_id ? String(row.run_id) : null,
    title: String(row.title),
    tagline: String(row.tagline),
    description: String(row.description),
    targetUser: String(row.target_user),
    problemStatement: String(row.problem_statement),
    proposedSolution: String(row.proposed_solution),
    riskConsiderations: String(row.risk_considerations),
    proofPlan: String(row.proof_plan),
    scores,
    rationales,
    tags: (row.tags as string[]) ?? [],
    wellnessDomain: String(row.wellness_domain ?? ''),
    isPublished: Boolean(row.is_published),
    featuredDate: row.featured_date ? String(row.featured_date) : null,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
    paper,
  }
}

function mapPaperRow(row: Record<string, unknown>): ResearchPaper {
  return {
    id: String(row.id),
    externalId: String(row.external_id),
    source: row.source as 'arxiv' | 'pubmed',
    title: String(row.title),
    abstract: String(row.abstract),
    authors: (row.authors as string[]) ?? [],
    publishedDate: String(row.published_date),
    url: String(row.url),
    doi: row.doi ? String(row.doi) : null,
    categories: (row.categories as string[]) ?? [],
    researchQuestion: String(row.research_question),
    researchMethod: String(row.research_method),
    researchSample: String(row.research_sample),
    researchFinding: String(row.research_finding),
    researchLimitations: String(row.research_limitations),
    createdAt: String(row.created_at),
  }
}

export async function getOpportunities(
  page = 1,
  limit = 12
): Promise<{ items: Opportunity[]; total: number; hasMore: boolean }> {
  const supabase = await createClient()
  const from = (page - 1) * limit
  const to = from + limit - 1

  const { data, error, count } = await supabase
    .from('opportunities')
    .select('*, research_papers(*)', { count: 'exact' })
    .eq('is_published', true)
    .order('featured_date', { ascending: false, nullsFirst: false })
    .order('created_at', { ascending: false })
    .range(from, to)

  if (error) throw new Error(error.message)

  const items = (data ?? []).map((row) => mapRow(row as unknown as Record<string, unknown>))
  const total = count ?? 0

  return { items, total, hasMore: to + 1 < total }
}

export async function getOpportunityById(id: string): Promise<Opportunity | null> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('opportunities')
    .select('*, research_papers(*)')
    .eq('id', id)
    .eq('is_published', true)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null // not found
    throw new Error(error.message)
  }

  return mapRow(data as unknown as Record<string, unknown>)
}

export async function getOpportunityWithBlueprint(
  id: string
): Promise<(Opportunity & { blueprint: AppBlueprint | null }) | null> {
  const supabase = await createClient()

  const { data: opp, error: oppError } = await supabase
    .from('opportunities')
    .select('*, research_papers(*)')
    .eq('id', id)
    .eq('is_published', true)
    .single()

  if (oppError) {
    if (oppError.code === 'PGRST116') return null
    throw new Error(oppError.message)
  }

  const { data: bp } = await supabase
    .from('app_blueprints')
    .select('*')
    .eq('opportunity_id', id)
    .maybeSingle()

  const opportunity = mapRow(opp as unknown as Record<string, unknown>)

  return {
    ...opportunity,
    blueprint: bp ? mapBlueprintRow(bp as unknown as Record<string, unknown>) : null,
  }
}

function mapBlueprintRow(row: Record<string, unknown>): AppBlueprint {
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

export async function getOpportunitiesWithPrototypes(
  page = 1,
  limit = 12
): Promise<{ items: OpportunityWithPrototype[]; total: number; hasMore: boolean }> {
  const supabase = await createClient()
  const from = (page - 1) * limit
  const to = from + limit - 1

  const { data, error, count } = await supabase
    .from('opportunities')
    .select('*, research_papers(*), app_prototypes(id, opportunity_id, blueprint_id, html, version, generation_notes, created_at), app_blueprints(app_name)', { count: 'exact' })
    .eq('is_published', true)
    .order('featured_date', { ascending: false, nullsFirst: false })
    .order('created_at', { ascending: false })
    .range(from, to)

  if (error) throw new Error(error.message)

  const items = (data ?? []).map((row) => {
    const opportunity = mapRow(row as unknown as Record<string, unknown>)
    const prototypes = (row as Record<string, unknown>).app_prototypes as Record<string, unknown>[] | null
    const blueprints = (row as Record<string, unknown>).app_blueprints as Record<string, unknown>[] | null

    // Get the highest-version prototype
    let prototype: AppPrototype | null = null
    if (prototypes && prototypes.length > 0) {
      const sorted = [...prototypes].sort((a, b) => Number(b.version) - Number(a.version))
      const p = sorted[0]
      prototype = {
        id: String(p.id),
        opportunityId: String(p.opportunity_id),
        blueprintId: p.blueprint_id ? String(p.blueprint_id) : null,
        html: String(p.html),
        version: Number(p.version),
        generationNotes: p.generation_notes ? String(p.generation_notes) : null,
        createdAt: String(p.created_at),
      }
    }

    const blueprintAppName = blueprints && blueprints.length > 0
      ? String(blueprints[0].app_name)
      : null

    return { ...opportunity, prototype, blueprintAppName }
  })

  const total = count ?? 0
  return { items, total, hasMore: to + 1 < total }
}
