// ============================================================
// ENUMS / LITERALS
// ============================================================

export type SourceDb = 'arxiv' | 'pubmed'
export type RunStatus = 'success' | 'failed' | 'partial'
export type FeaturePriority = 'must-have' | 'should-have' | 'nice-to-have'
export type ScoreTier = 'low' | 'moderate' | 'strong' | 'exceptional'
export type ScoreDimensionKey =
  | 'innovation'
  | 'demand'
  | 'competition'
  | 'monetization'
  | 'impact'
  | 'trendAlignment'
  | 'composite'

// ============================================================
// SCORE TYPES
// ============================================================

export interface ScoreDimensionData {
  value: number // 0–100
  rationale: string
}

export interface ScoreValues {
  innovation: number
  demand: number
  competition: number
  monetization: number
  impact: number
  trendAlignment: number
  composite: number
}

export interface ScoreRationales {
  innovation: string
  demand: string
  competition: string
  monetization: string
  impact: string
  trendAlignment: string
  composite: string
}

export interface ScoreSet {
  innovation: ScoreDimensionData
  demand: ScoreDimensionData
  competition: ScoreDimensionData
  monetization: ScoreDimensionData
  impact: ScoreDimensionData
  trendAlignment: ScoreDimensionData
  composite: ScoreDimensionData
}

// ============================================================
// RESEARCH PAPER
// ============================================================

export interface ResearchPaper {
  id: string
  externalId: string
  source: SourceDb
  title: string
  abstract: string
  authors: string[]
  publishedDate: string // ISO date YYYY-MM-DD
  url: string
  doi: string | null
  categories: string[]
  researchQuestion: string
  researchMethod: string
  researchSample: string
  researchFinding: string
  researchLimitations: string
  createdAt: string
}

// ============================================================
// OPPORTUNITY
// ============================================================

export interface Opportunity {
  id: string
  paperId: string
  runId: string | null
  title: string
  tagline: string
  description: string
  targetUser: string
  problemStatement: string
  proposedSolution: string
  riskConsiderations: string
  proofPlan: string
  scores: ScoreValues
  rationales: ScoreRationales
  tags: string[]
  wellnessDomain: string
  isPublished: boolean
  featuredDate: string | null // ISO date
  createdAt: string
  updatedAt: string
  // Joined relations (optional — present when fetched with joins)
  paper?: ResearchPaper
  blueprint?: AppBlueprint | null
}

// ============================================================
// APP BLUEPRINT
// ============================================================

export interface FeatureItem {
  name: string
  description: string
  priority: FeaturePriority
}

export interface PersonaItem {
  name: string
  role: string
  ageRange: string
  pain: string
  goal: string
}

export interface TechStackData {
  frontend?: string
  backend?: string
  ml?: string
  infra?: string
  integrations?: string[]
}

export interface PriceTier {
  tier: string
  priceUsd: number
  description?: string
  features: string
}

export interface MonetizationModelData {
  type: string
  priceTiers: PriceTier[]
  rationale: string
}

export interface ChecklistItem {
  item: string
  done: boolean
}

export interface AppBlueprint {
  id: string
  opportunityId: string
  appName: string
  appTagline: string
  coreFeatures: FeatureItem[]
  userPersonas: PersonaItem[]
  techStack: TechStackData
  monetizationModel: MonetizationModelData
  mvpChecklist: ChecklistItem[]
  goToMarket: string
  competitiveMoat: string
  generatedBy: string
  modelVersion: string
  createdAt: string
  updatedAt: string
}

// ============================================================
// DAILY RUN
// ============================================================

export interface DailyRun {
  id: string
  runDate: string // ISO date
  status: RunStatus
  papersFetched: number
  papersConsidered: number
  paperSelectedId: string | null
  opportunityId: string | null
  startedAt: string
  completedAt: string | null
  durationMs: number | null
  errorMessage: string | null
  errorNode: string | null
  executionLog: Record<string, unknown>
  createdAt: string
}

// ============================================================
// ADMIN SETTINGS
// ============================================================

export interface ScoringWeights {
  innovation: number
  demand: number
  competition: number
  monetization: number
  impact: number
  trendAlignment: number
}

export interface AdminSettings {
  id: string
  searchKeywords: string[]
  weights: ScoringWeights
  sourcesEnabled: SourceDb[]
  maxPapersPerRun: number
  runHourUtc: number
  updatedAt: string
  updatedBy: string | null
}

// ============================================================
// INGEST PAYLOAD (n8n → /api/ingest)
// ============================================================

export interface IngestMeta {
  runDate: string
  startedAt: string
  completedAt: string
  durationMs: number
  workflowVersion: string
  papersFetched: number
  papersConsidered: number
  modelUsed: string
}

export interface IngestResearchPaper {
  externalId: string
  source: SourceDb
  title: string
  abstract: string
  authors: string[]
  publishedDate: string
  url: string
  doi?: string | null
  categories: string[]
  researchQuestion: string
  researchMethod: string
  researchSample: string
  researchFinding: string
  researchLimitations: string
}

export interface IngestScoreDimension {
  value: number
  rationale: string
}

export interface IngestScores {
  innovation: IngestScoreDimension
  demand: IngestScoreDimension
  competition: IngestScoreDimension
  monetization: IngestScoreDimension
  impact: IngestScoreDimension
  trend_alignment: IngestScoreDimension
  composite: IngestScoreDimension
}

export interface IngestOpportunity {
  title: string
  tagline: string
  description: string
  targetUser: string
  problemStatement: string
  proposedSolution: string
  riskConsiderations: string
  proofPlan: string
  tags: string[]
  wellnessDomain: string
  scores: IngestScores
}

export interface IngestBlueprintFeature {
  name: string
  description: string
  priority: FeaturePriority
}

export interface IngestBlueprintPersona {
  name: string
  role: string
  age_range: string
  pain: string
  goal: string
}

export interface IngestBlueprintPriceTier {
  tier: string
  price_usd: number
  description?: string
  features: string
}

export interface IngestBlueprint {
  present: boolean
  appName?: string
  appTagline?: string
  coreFeatures?: IngestBlueprintFeature[]
  userPersonas?: IngestBlueprintPersona[]
  techStack?: TechStackData
  monetizationModel?: {
    type: string
    price_points: IngestBlueprintPriceTier[]
    rationale: string
  }
  mvpChecklist?: Array<{ item: string; done: boolean }>
  goToMarket?: string
  competitiveMoat?: string
}

export interface IngestPayload {
  meta: IngestMeta
  research_paper: IngestResearchPaper
  opportunity: IngestOpportunity
  app_blueprint: IngestBlueprint
}

// ============================================================
// API RESPONSE TYPES
// ============================================================

export interface ApiSuccess<T> {
  success: true
  data: T
}

export interface ApiError {
  success: false
  error: string
  details?: unknown
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
  hasMore: boolean
}

// ============================================================
// APP PROTOTYPE
// ============================================================

export interface AppPrototype {
  id: string
  opportunityId: string
  blueprintId: string | null
  html: string
  version: number
  generationNotes: string | null
  createdAt: string
}

export interface GeneratePrototypeResponse {
  prototypeId: string
  version: number
  opportunityId: string
}

export interface RefinePrototypeRequest {
  instructions: string
}
