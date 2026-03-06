-- ============================================================
-- Minding Labs — App Prototypes
-- ============================================================

CREATE TABLE app_prototypes (
  id                UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  opportunity_id    UUID        NOT NULL REFERENCES opportunities (id) ON DELETE CASCADE,
  blueprint_id      UUID        REFERENCES app_blueprints (id) ON DELETE SET NULL,
  html              TEXT        NOT NULL,
  version           INTEGER     NOT NULL DEFAULT 1,
  generation_notes  TEXT,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Composite index: find current prototype for an opportunity
CREATE INDEX idx_app_prototypes_opportunity_id ON app_prototypes (opportunity_id);
CREATE INDEX idx_app_prototypes_opportunity_version
  ON app_prototypes (opportunity_id, version DESC);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE app_prototypes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "prototypes_public_read"
  ON app_prototypes FOR SELECT USING (TRUE);

CREATE POLICY "prototypes_service_write"
  ON app_prototypes FOR ALL USING (auth.role() = 'service_role');
