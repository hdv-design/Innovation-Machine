-- ============================================================
-- Minding Labs — Initial Schema
-- Run this in the Supabase SQL Editor in order
-- ============================================================

-- ============================================================
-- ENUMS
-- ============================================================

CREATE TYPE run_status AS ENUM ('success', 'failed', 'partial');
CREATE TYPE source_db AS ENUM ('arxiv', 'pubmed');

-- ============================================================
-- SHARED TRIGGER FUNCTION
-- ============================================================

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================================
-- RESEARCH PAPERS
-- ============================================================

CREATE TABLE research_papers (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  external_id          TEXT NOT NULL,
  source               source_db NOT NULL,
  title                TEXT NOT NULL,
  abstract             TEXT NOT NULL,
  authors              TEXT[] NOT NULL DEFAULT '{}',
  published_date       DATE NOT NULL,
  url                  TEXT NOT NULL,
  doi                  TEXT,
  categories           TEXT[] NOT NULL DEFAULT '{}',
  -- LLM-extracted research payload
  research_question    TEXT NOT NULL,
  research_method      TEXT NOT NULL,
  research_sample      TEXT NOT NULL,
  research_finding     TEXT NOT NULL,
  research_limitations TEXT NOT NULL,
  -- Metadata
  created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT research_papers_external_source_unique UNIQUE (external_id, source)
);

CREATE INDEX idx_research_papers_source ON research_papers (source);
CREATE INDEX idx_research_papers_published_date ON research_papers (published_date DESC);
CREATE INDEX idx_research_papers_created_at ON research_papers (created_at DESC);

-- ============================================================
-- OPPORTUNITIES
-- ============================================================

CREATE TABLE opportunities (
  id                        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  paper_id                  UUID NOT NULL REFERENCES research_papers (id) ON DELETE RESTRICT,
  run_id                    UUID, -- FK added after daily_runs table created
  -- Product idea
  title                     TEXT NOT NULL,
  tagline                   TEXT NOT NULL,
  description               TEXT NOT NULL,
  target_user               TEXT NOT NULL,
  problem_statement         TEXT NOT NULL,
  proposed_solution         TEXT NOT NULL,
  -- Risk + proof
  risk_considerations       TEXT NOT NULL,
  proof_plan                TEXT NOT NULL,
  -- Scores (0–100)
  score_innovation          NUMERIC(5,2) NOT NULL CHECK (score_innovation BETWEEN 0 AND 100),
  score_demand              NUMERIC(5,2) NOT NULL CHECK (score_demand BETWEEN 0 AND 100),
  score_competition         NUMERIC(5,2) NOT NULL CHECK (score_competition BETWEEN 0 AND 100),
  score_monetization        NUMERIC(5,2) NOT NULL CHECK (score_monetization BETWEEN 0 AND 100),
  score_impact              NUMERIC(5,2) NOT NULL CHECK (score_impact BETWEEN 0 AND 100),
  score_trend_alignment     NUMERIC(5,2) NOT NULL CHECK (score_trend_alignment BETWEEN 0 AND 100),
  score_composite           NUMERIC(5,2) NOT NULL CHECK (score_composite BETWEEN 0 AND 100),
  -- Score rationale text
  rationale_innovation      TEXT NOT NULL DEFAULT '',
  rationale_demand          TEXT NOT NULL DEFAULT '',
  rationale_competition     TEXT NOT NULL DEFAULT '',
  rationale_monetization    TEXT NOT NULL DEFAULT '',
  rationale_impact          TEXT NOT NULL DEFAULT '',
  rationale_trend_alignment TEXT NOT NULL DEFAULT '',
  rationale_composite       TEXT NOT NULL DEFAULT '',
  -- Classification
  tags                      TEXT[] NOT NULL DEFAULT '{}',
  wellness_domain           TEXT NOT NULL DEFAULT '',
  -- Publishing
  is_published              BOOLEAN NOT NULL DEFAULT TRUE,
  featured_date             DATE,
  -- Metadata
  created_at                TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at                TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_opportunities_paper_id ON opportunities (paper_id);
CREATE INDEX idx_opportunities_run_id ON opportunities (run_id);
CREATE INDEX idx_opportunities_featured_date ON opportunities (featured_date DESC);
CREATE INDEX idx_opportunities_score_composite ON opportunities (score_composite DESC);
CREATE INDEX idx_opportunities_is_published ON opportunities (is_published);
CREATE INDEX idx_opportunities_created_at ON opportunities (created_at DESC);
CREATE INDEX idx_opportunities_wellness_domain ON opportunities (wellness_domain);

CREATE TRIGGER trg_opportunities_updated_at
  BEFORE UPDATE ON opportunities
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================================
-- APP BLUEPRINTS
-- ============================================================

CREATE TABLE app_blueprints (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  opportunity_id      UUID NOT NULL REFERENCES opportunities (id) ON DELETE CASCADE,
  -- Blueprint fields
  app_name            TEXT NOT NULL,
  app_tagline         TEXT NOT NULL,
  core_features       JSONB NOT NULL DEFAULT '[]',
  user_personas       JSONB NOT NULL DEFAULT '[]',
  tech_stack          JSONB NOT NULL DEFAULT '{}',
  monetization_model  JSONB NOT NULL DEFAULT '{}',
  mvp_checklist       JSONB NOT NULL DEFAULT '[]',
  go_to_market        TEXT NOT NULL DEFAULT '',
  competitive_moat    TEXT NOT NULL DEFAULT '',
  -- Generation metadata
  generated_by        TEXT NOT NULL DEFAULT 'n8n',
  model_version       TEXT NOT NULL DEFAULT '',
  -- Metadata
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT app_blueprints_opportunity_unique UNIQUE (opportunity_id)
);

CREATE INDEX idx_app_blueprints_opportunity_id ON app_blueprints (opportunity_id);

CREATE TRIGGER trg_app_blueprints_updated_at
  BEFORE UPDATE ON app_blueprints
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================================
-- DAILY RUNS
-- ============================================================

CREATE TABLE daily_runs (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  run_date            DATE NOT NULL UNIQUE,
  status              run_status NOT NULL DEFAULT 'success',
  papers_fetched      INTEGER NOT NULL DEFAULT 0,
  papers_considered   INTEGER NOT NULL DEFAULT 0,
  paper_selected_id   UUID REFERENCES research_papers (id),
  opportunity_id      UUID REFERENCES opportunities (id),
  -- Timing
  started_at          TIMESTAMPTZ NOT NULL,
  completed_at        TIMESTAMPTZ,
  duration_ms         INTEGER,
  -- Error capture
  error_message       TEXT,
  error_node          TEXT,
  -- Full run log
  execution_log       JSONB NOT NULL DEFAULT '{}',
  -- Metadata
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_daily_runs_run_date ON daily_runs (run_date DESC);
CREATE INDEX idx_daily_runs_status ON daily_runs (status);

-- Add FK from opportunities back to daily_runs
ALTER TABLE opportunities
  ADD CONSTRAINT fk_opportunities_run_id
  FOREIGN KEY (run_id) REFERENCES daily_runs (id) ON DELETE SET NULL;

-- ============================================================
-- ADMIN SETTINGS (singleton)
-- ============================================================

CREATE TABLE admin_settings (
  id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  search_keywords         TEXT[] NOT NULL DEFAULT ARRAY[
    'mental wellness', 'behavior change', 'stress', 'sleep',
    'resilience', 'habit formation', 'anxiety', 'mindfulness'
  ],
  weight_innovation       NUMERIC(4,3) NOT NULL DEFAULT 0.200,
  weight_demand           NUMERIC(4,3) NOT NULL DEFAULT 0.250,
  weight_competition      NUMERIC(4,3) NOT NULL DEFAULT 0.150,
  weight_monetization     NUMERIC(4,3) NOT NULL DEFAULT 0.150,
  weight_impact           NUMERIC(4,3) NOT NULL DEFAULT 0.150,
  weight_trend_alignment  NUMERIC(4,3) NOT NULL DEFAULT 0.100,
  sources_enabled         TEXT[] NOT NULL DEFAULT ARRAY['arxiv', 'pubmed'],
  max_papers_per_run      INTEGER NOT NULL DEFAULT 20,
  run_hour_utc            INTEGER NOT NULL DEFAULT 6 CHECK (run_hour_utc BETWEEN 0 AND 23),
  updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_by              TEXT
);

-- Singleton constraint
CREATE UNIQUE INDEX idx_admin_settings_singleton ON admin_settings ((TRUE));

-- Seed default row
INSERT INTO admin_settings DEFAULT VALUES;

CREATE TRIGGER trg_admin_settings_updated_at
  BEFORE UPDATE ON admin_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

-- research_papers: public read, service_role write
ALTER TABLE research_papers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "research_papers_public_read"
  ON research_papers FOR SELECT USING (TRUE);
CREATE POLICY "research_papers_service_write"
  ON research_papers FOR ALL USING (auth.role() = 'service_role');

-- opportunities: public read (published only), service_role write
ALTER TABLE opportunities ENABLE ROW LEVEL SECURITY;
CREATE POLICY "opportunities_public_read"
  ON opportunities FOR SELECT USING (is_published = TRUE);
CREATE POLICY "opportunities_service_write"
  ON opportunities FOR ALL USING (auth.role() = 'service_role');

-- app_blueprints: public read, service_role write
ALTER TABLE app_blueprints ENABLE ROW LEVEL SECURITY;
CREATE POLICY "blueprints_public_read"
  ON app_blueprints FOR SELECT USING (TRUE);
CREATE POLICY "blueprints_service_write"
  ON app_blueprints FOR ALL USING (auth.role() = 'service_role');

-- daily_runs: authenticated read, service_role write
ALTER TABLE daily_runs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "runs_admin_read"
  ON daily_runs FOR SELECT USING (auth.role() IN ('authenticated', 'service_role'));
CREATE POLICY "runs_service_write"
  ON daily_runs FOR ALL USING (auth.role() = 'service_role');

-- admin_settings: authenticated read/write, service_role insert
ALTER TABLE admin_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "settings_admin_read"
  ON admin_settings FOR SELECT USING (auth.role() IN ('authenticated', 'service_role'));
CREATE POLICY "settings_admin_write"
  ON admin_settings FOR UPDATE USING (auth.role() IN ('authenticated', 'service_role'));
CREATE POLICY "settings_service_insert"
  ON admin_settings FOR INSERT WITH CHECK (auth.role() = 'service_role');
