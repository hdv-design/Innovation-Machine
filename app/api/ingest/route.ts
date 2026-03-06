import { NextResponse } from 'next/server'
import { IngestPayloadSchema } from '@/lib/validation/ingest'
import { createServiceClient } from '@/lib/supabase/server'

export async function POST(req: Request) {
  // ── 1. Auth: validate ingest secret ──────────────────────
  const secret = req.headers.get('x-ingest-secret')
  if (!secret || secret !== process.env.INGEST_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // ── 2. Parse body ─────────────────────────────────────────
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  // ── 3. Validate with Zod ──────────────────────────────────
  const parsed = IngestPayloadSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Payload validation failed', details: parsed.error.flatten() },
      { status: 422 }
    )
  }

  const payload = parsed.data
  const supabase = await createServiceClient()

  try {
    // ── 4. Upsert research paper ──────────────────────────
    const paperData = {
      external_id: payload.research_paper.external_id,
      source: payload.research_paper.source,
      title: payload.research_paper.title,
      abstract: payload.research_paper.abstract,
      authors: payload.research_paper.authors,
      published_date: payload.research_paper.published_date,
      url: payload.research_paper.url,
      doi: payload.research_paper.doi ?? null,
      categories: payload.research_paper.categories,
      research_question: payload.research_paper.research_question,
      research_method: payload.research_paper.research_method,
      research_sample: payload.research_paper.research_sample,
      research_finding: payload.research_paper.research_finding,
      research_limitations: payload.research_paper.research_limitations,
    }

    const { data: paper, error: paperError } = await supabase
      .from('research_papers')
      .upsert(paperData, { onConflict: 'external_id,source' })
      .select('id')
      .single()

    if (paperError) throw new Error(`research_papers upsert: ${paperError.message}`)

    // ── 5. Create daily run ───────────────────────────────
    const { data: run, error: runError } = await supabase
      .from('daily_runs')
      .upsert(
        {
          run_date: payload.meta.run_date,
          status: 'success',
          papers_fetched: payload.meta.papers_fetched,
          papers_considered: payload.meta.papers_considered,
          paper_selected_id: paper.id,
          started_at: payload.meta.started_at,
          completed_at: payload.meta.completed_at,
          duration_ms: payload.meta.duration_ms,
          execution_log: { workflow_version: payload.meta.workflow_version, model_used: payload.meta.model_used },
        },
        { onConflict: 'run_date' }
      )
      .select('id')
      .single()

    if (runError) throw new Error(`daily_runs upsert: ${runError.message}`)

    // ── 6. Insert opportunity ─────────────────────────────
    const opp = payload.opportunity
    const { data: opportunity, error: oppError } = await supabase
      .from('opportunities')
      .insert({
        paper_id: paper.id,
        run_id: run.id,
        title: opp.title,
        tagline: opp.tagline,
        description: opp.description,
        target_user: opp.target_user,
        problem_statement: opp.problem_statement,
        proposed_solution: opp.proposed_solution,
        risk_considerations: opp.risk_considerations,
        proof_plan: opp.proof_plan,
        score_innovation: opp.scores.innovation.value,
        score_demand: opp.scores.demand.value,
        score_competition: opp.scores.competition.value,
        score_monetization: opp.scores.monetization.value,
        score_impact: opp.scores.impact.value,
        score_trend_alignment: opp.scores.trend_alignment.value,
        score_composite: opp.scores.composite.value,
        rationale_innovation: opp.scores.innovation.rationale,
        rationale_demand: opp.scores.demand.rationale,
        rationale_competition: opp.scores.competition.rationale,
        rationale_monetization: opp.scores.monetization.rationale,
        rationale_impact: opp.scores.impact.rationale,
        rationale_trend_alignment: opp.scores.trend_alignment.rationale,
        rationale_composite: opp.scores.composite.rationale,
        tags: opp.tags,
        wellness_domain: opp.wellness_domain,
        is_published: true,
        featured_date: payload.meta.run_date,
      })
      .select('id')
      .single()

    if (oppError) throw new Error(`opportunities insert: ${oppError.message}`)

    // Update daily_run with opportunity_id
    await supabase
      .from('daily_runs')
      .update({ opportunity_id: opportunity.id })
      .eq('id', run.id)

    // ── 7. Insert app blueprint (if present) ─────────────
    let blueprintId: string | null = null

    if (payload.app_blueprint.present) {
      const bp = payload.app_blueprint

      const { data: blueprint, error: bpError } = await supabase
        .from('app_blueprints')
        .insert({
          opportunity_id: opportunity.id,
          app_name: bp.app_name!,
          app_tagline: bp.app_tagline!,
          core_features: bp.core_features ?? [],
          user_personas: bp.user_personas ?? [],
          tech_stack: bp.tech_stack ?? {},
          monetization_model: bp.monetization_model
            ? {
                type: bp.monetization_model.type,
                priceTiers: bp.monetization_model.price_points,
                rationale: bp.monetization_model.rationale,
              }
            : {},
          mvp_checklist: bp.mvp_checklist ?? [],
          go_to_market: bp.go_to_market ?? '',
          competitive_moat: bp.competitive_moat ?? '',
          generated_by: 'n8n',
        })
        .select('id')
        .single()

      if (bpError) throw new Error(`app_blueprints insert: ${bpError.message}`)
      blueprintId = blueprint.id
    }

    // ── 7b. Store prototype HTML if provided by n8n ───────
    if (payload.prototype_html && blueprintId) {
      const { error: protoError } = await supabase
        .from('app_prototypes')
        .insert({
          opportunity_id: opportunity.id,
          blueprint_id: blueprintId,
          html: payload.prototype_html,
          version: 1,
          generation_notes: 'Generated by n8n pipeline',
        })

      if (protoError) {
        console.error('[ingest] app_prototypes insert:', protoError.message)
      }
    }

    // ── 8. Return success ─────────────────────────────────
    return NextResponse.json(
      {
        success: true,
        opportunity_id: opportunity.id,
        run_id: run.id,
        blueprint_id: blueprintId,
      },
      { status: 201 }
    )
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    console.error('[ingest]', message)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
