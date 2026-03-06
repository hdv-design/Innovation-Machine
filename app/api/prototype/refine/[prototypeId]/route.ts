import { NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { createServiceClient } from '@/lib/supabase/server'
import { buildRefinementPrompt } from '@/lib/utils/prototype-prompt'

interface RouteContext {
  params: Promise<{ prototypeId: string }>
}

export async function POST(req: Request, { params }: RouteContext) {
  // ── 1. Parse body ──────────────────────────────────────────
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const instructions =
    body !== null &&
    typeof body === 'object' &&
    'instructions' in body &&
    typeof (body as Record<string, unknown>).instructions === 'string'
      ? ((body as Record<string, unknown>).instructions as string).trim()
      : ''

  if (!instructions) {
    return NextResponse.json({ error: 'instructions field is required' }, { status: 422 })
  }

  // ── 3. Fetch existing prototype ────────────────────────────
  const { prototypeId } = await params
  const service = await createServiceClient()

  const { data: existing, error: fetchError } = await service
    .from('app_prototypes')
    .select('*')
    .eq('id', prototypeId)
    .single()

  if (fetchError || !existing) {
    return NextResponse.json({ error: 'Prototype not found' }, { status: 404 })
  }

  const row = existing as Record<string, unknown>
  const opportunityId = String(row.opportunity_id)
  const currentHtml = String(row.html)
  const currentVersion = Number(row.version)

  // ── 4. Call Anthropic ──────────────────────────────────────
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  const prompt = buildRefinementPrompt(currentHtml, instructions)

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
    html = textBlock.text.trim().replace(/^```html\n?/, '').replace(/\n?```$/, '')
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Anthropic API error'
    console.error('[prototype/refine]', msg)
    return NextResponse.json({ error: msg }, { status: 502 })
  }

  // ── 5. Insert new version ──────────────────────────────────
  const { data: proto, error: insertError } = await service
    .from('app_prototypes')
    .insert({
      opportunity_id: opportunityId,
      blueprint_id: row.blueprint_id ?? null,
      html,
      version: currentVersion + 1,
      generation_notes: instructions,
    })
    .select('id, version')
    .single()

  if (insertError) return NextResponse.json({ error: insertError.message }, { status: 500 })

  return NextResponse.json(
    { prototypeId: proto.id, version: proto.version, opportunityId },
    { status: 201 }
  )
}
