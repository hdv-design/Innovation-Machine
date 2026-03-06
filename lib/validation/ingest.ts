import { z } from 'zod'

// ============================================================
// PRIMITIVES
// ============================================================

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Must be YYYY-MM-DD')
const isoDatetime = z.string().datetime({ message: 'Must be ISO 8601 datetime' })
const scoreValue = z.number().int().min(0).max(100)

// ============================================================
// META
// ============================================================

export const IngestMetaSchema = z.object({
  run_date: isoDate,
  started_at: isoDatetime,
  completed_at: isoDatetime,
  duration_ms: z.number().int().positive(),
  workflow_version: z.string().min(1),
  papers_fetched: z.number().int().min(0),
  papers_considered: z.number().int().min(0),
  model_used: z.string().min(1),
})

// ============================================================
// RESEARCH PAPER
// ============================================================

export const IngestResearchPaperSchema = z.object({
  external_id: z.string().min(1),
  source: z.enum(['arxiv', 'pubmed']),
  title: z.string().min(1),
  abstract: z.string().min(1),
  authors: z.array(z.string()).min(1),
  published_date: isoDate,
  url: z.string().url(),
  doi: z.string().nullable().optional(),
  categories: z.array(z.string()).default([]),
  research_question: z.string().min(1),
  research_method: z.string().min(1),
  research_sample: z.string().min(1),
  research_finding: z.string().min(1),
  research_limitations: z.string().min(1),
})

// ============================================================
// SCORES
// ============================================================

const ScoreDimensionSchema = z.object({
  value: scoreValue,
  rationale: z.string().min(1),
})

export const IngestScoresSchema = z.object({
  innovation: ScoreDimensionSchema,
  demand: ScoreDimensionSchema,
  competition: ScoreDimensionSchema,
  monetization: ScoreDimensionSchema,
  impact: ScoreDimensionSchema,
  trend_alignment: ScoreDimensionSchema,
  composite: ScoreDimensionSchema,
})

// ============================================================
// OPPORTUNITY
// ============================================================

export const IngestOpportunitySchema = z.object({
  title: z.string().min(1),
  tagline: z.string().min(1),
  description: z.string().min(1),
  target_user: z.string().min(1),
  problem_statement: z.string().min(1),
  proposed_solution: z.string().min(1),
  risk_considerations: z.string().min(1),
  proof_plan: z.string().min(1),
  tags: z.array(z.string()).default([]),
  wellness_domain: z.string().default(''),
  scores: IngestScoresSchema,
})

// ============================================================
// APP BLUEPRINT
// ============================================================

const FeatureItemSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  priority: z.enum(['must-have', 'should-have', 'nice-to-have']),
})

const PersonaItemSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  age_range: z.string().optional().default(''),
  pain: z.string().min(1),
  goal: z.string().min(1),
})

const PriceTierSchema = z.object({
  tier: z.string().min(1),
  price_usd: z.number().min(0),
  description: z.string().optional(),
  features: z.string().min(1),
})

export const IngestBlueprintSchema = z.discriminatedUnion('present', [
  // Blueprint not included
  z.object({ present: z.literal(false) }),
  // Blueprint included — all fields required
  z.object({
    present: z.literal(true),
    app_name: z.string().min(1),
    app_tagline: z.string().min(1),
    core_features: z.array(FeatureItemSchema).min(1),
    user_personas: z.array(PersonaItemSchema).min(1),
    tech_stack: z
      .object({
        frontend: z.string().optional(),
        backend: z.string().optional(),
        ml: z.string().optional(),
        infra: z.string().optional(),
        integrations: z.array(z.string()).optional().default([]),
      })
      .default({}),
    monetization_model: z
      .object({
        type: z.string().min(1),
        price_points: z.array(PriceTierSchema).default([]),
        rationale: z.string().min(1),
      })
      .optional(),
    mvp_checklist: z
      .array(z.object({ item: z.string().min(1), done: z.boolean() }))
      .default([]),
    go_to_market: z.string().default(''),
    competitive_moat: z.string().default(''),
  }),
])

// ============================================================
// TOP-LEVEL PAYLOAD
// ============================================================

export const IngestPayloadSchema = z.object({
  meta: IngestMetaSchema,
  research_paper: IngestResearchPaperSchema,
  opportunity: IngestOpportunitySchema,
  app_blueprint: IngestBlueprintSchema,
  prototype_html: z.string().min(100).optional(),
})

export type ValidatedIngestPayload = z.infer<typeof IngestPayloadSchema>
