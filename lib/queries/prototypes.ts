import { createClient } from '@/lib/supabase/server'
import type { AppPrototype } from '@/lib/types'

function mapRow(row: Record<string, unknown>): AppPrototype {
  return {
    id: String(row.id),
    opportunityId: String(row.opportunity_id),
    blueprintId: row.blueprint_id ? String(row.blueprint_id) : null,
    html: String(row.html),
    version: Number(row.version),
    generationNotes: row.generation_notes ? String(row.generation_notes) : null,
    createdAt: String(row.created_at),
  }
}

/**
 * Returns the current (highest-version) prototype for an opportunity,
 * or null if none exists.
 */
export async function getCurrentPrototype(
  opportunityId: string
): Promise<AppPrototype | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('app_prototypes')
    .select('*')
    .eq('opportunity_id', opportunityId)
    .order('version', { ascending: false })
    .limit(1)
    .maybeSingle()

  if (error) throw new Error(error.message)
  if (!data) return null
  return mapRow(data as unknown as Record<string, unknown>)
}

/**
 * Returns the last N versions of the prototype for an opportunity.
 */
export async function getPrototypeHistory(
  opportunityId: string,
  limit = 3
): Promise<AppPrototype[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('app_prototypes')
    .select('id, opportunity_id, blueprint_id, version, generation_notes, created_at')
    .eq('opportunity_id', opportunityId)
    .order('version', { ascending: false })
    .limit(limit)

  if (error) throw new Error(error.message)
  return (data ?? []).map((row) =>
    mapRow({ ...row, html: '' } as unknown as Record<string, unknown>)
  )
}
