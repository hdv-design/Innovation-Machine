import { NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { createServiceClient } from '@/lib/supabase/server'
import { buildGenerationPrompt } from '@/lib/utils/prototype-prompt'
import type { AppBlueprint } from '@/lib/types'

interface RouteContext {
  params: Promise<{ opportunityId: string }>
}

export async function POST(_req: Request, { params }: RouteContext) {
  const { opportunityId } = await params
  const service = await createServiceClient()

  // ── 2. Fetch blueprint ─────────────────────────────────────
  const { data: bpRow, error: bpError } = await service
    .from('app_blueprints')
    .select('*')
    .eq('opportunity_id', opportunityId)
    .maybeSingle()

  if (bpError) return NextResponse.json({ error: bpError.message }, { status: 500 })
  if (!bpRow) {
    return NextResponse.json(
      { error: 'No blueprint found for this opportunity' },
      { status: 404 }
    )
  }

  const row = bpRow as Record<string, unknown>
  const blueprint: AppBlueprint = {
    id: String(row.id),
    opportunityId: String(row.opportunity_id),
    appName: String(row.app_name),
    appTagline: String(row.app_tagline),
    coreFeatures: (row.core_features as AppBlueprint['coreFeatures']) ?? [],
    userPersonas: (row.user_personas as AppBlueprint['userPersonas']) ?? [],
    techStack: (row.tech_stack as AppBlueprint['techStack']) ?? {},
    monetizationModel: (row.monetization_model as AppBlueprint['monetizationModel']) ?? {
      type: '', priceTiers: [], rationale: '',
    },
    mvpChecklist: (row.mvp_checklist as AppBlueprint['mvpChecklist']) ?? [],
    goToMarket: String(row.go_to_market ?? ''),
    competitiveMoat: String(row.competitive_moat ?? ''),
    generatedBy: String(row.generated_by ?? 'n8n'),
    modelVersion: String(row.model_version ?? ''),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  }

  // ── 3. Determine next version number ──────────────────────
  const { data: latestRow } = await service
    .from('app_prototypes')
    .select('version')
    .eq('opportunity_id', opportunityId)
    .order('version', { ascending: false })
    .limit(1)
    .maybeSingle()

  const nextVersion = latestRow ? (latestRow.version as number) + 1 : 1

  // ── 4. Call Anthropic ──────────────────────────────────────
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  const prompt = buildGenerationPrompt(blueprint)

  let html: string
  try {
    const message = await client.messages.create({
      model: 'claude-opus-4-6',
      max_tokens: 16000,
      messages: [{ role: 'user', content: prompt }],
    })

    const textBlock = message.content.find((c) => c.type === 'text')
    if (!textBlock || textBlock.type !== 'text') {
      throw new Error('No text content in Anthropic response')
    }
    // Strip any accidental markdown fences
    html = textBlock.text.trim().replace(/^```html\n?/, '').replace(/\n?```$/, '')
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Anthropic API error'
    console.error('[prototype/generate]', msg)
    return NextResponse.json({ error: msg }, { status: 502 })
  }

  // ── 5. Save ────────────────────────────────────────────────
  const { data: proto, error: insertError } = await service
    .from('app_prototypes')
    .insert({
      opportunity_id: opportunityId,
      blueprint_id: blueprint.id,
      html,
      version: nextVersion,
      generation_notes: 'Initial generation',
    })
    .select('id, version')
    .single()

  if (insertError) return NextResponse.json({ error: insertError.message }, { status: 500 })

  return NextResponse.json(
    { prototypeId: proto.id, version: proto.version, opportunityId },
    { status: 201 }
  )
}
