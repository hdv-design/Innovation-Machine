# Ingest Payload Contract — v1

**Endpoint:** `POST /api/ingest`
**Header:** `x-ingest-secret: <INGEST_SECRET>`
**Content-Type:** `application/json`

## Full Payload Structure

```json
{
  "meta": {
    "run_date": "2026-03-03",
    "started_at": "2026-03-03T06:00:12Z",
    "completed_at": "2026-03-03T06:03:47Z",
    "duration_ms": 215000,
    "workflow_version": "1.0.0",
    "papers_fetched": 18,
    "papers_considered": 18,
    "model_used": "gpt-4o"
  },
  "research_paper": {
    "external_id": "2403.01234",
    "source": "arxiv",
    "title": "Full paper title",
    "abstract": "Full abstract text",
    "authors": ["Smith, J.", "Lee, K."],
    "published_date": "2026-02-28",
    "url": "https://arxiv.org/abs/2403.01234",
    "doi": null,
    "categories": ["q-bio.NC", "cs.HC"],
    "research_question": "LLM-extracted research question",
    "research_method": "LLM-extracted method description",
    "research_sample": "LLM-extracted sample size and type",
    "research_finding": "LLM-extracted core finding",
    "research_limitations": "LLM-extracted limitations"
  },
  "opportunity": {
    "title": "Product idea title",
    "tagline": "One-line product pitch",
    "description": "2–3 paragraph product description",
    "target_user": "Who this is for",
    "problem_statement": "The problem being solved",
    "proposed_solution": "The solution approach",
    "risk_considerations": "Risks and safety considerations",
    "proof_plan": "How to validate in 30–90 days",
    "tags": ["mental-wellness", "wearables"],
    "wellness_domain": "stress",
    "scores": {
      "innovation":      { "value": 78, "rationale": "Why this score" },
      "demand":          { "value": 85, "rationale": "Why this score" },
      "competition":     { "value": 70, "rationale": "Why this score (higher = less competition)" },
      "monetization":    { "value": 72, "rationale": "Why this score" },
      "impact":          { "value": 82, "rationale": "Why this score" },
      "trend_alignment": { "value": 88, "rationale": "Why this score" },
      "composite":       { "value": 80, "rationale": "Overall rationale" }
    }
  },
  "app_blueprint": {
    "present": true,
    "app_name": "App Name",
    "app_tagline": "Short app description",
    "core_features": [
      { "name": "Feature name", "description": "What it does", "priority": "must-have" }
    ],
    "user_personas": [
      { "name": "Alex", "role": "Senior PM", "age_range": "32–40", "pain": "Pain point", "goal": "Goal" }
    ],
    "tech_stack": {
      "frontend": "React Native (Expo)",
      "backend": "Supabase",
      "integrations": ["Apple HealthKit"]
    },
    "monetization_model": {
      "type": "freemium-subscription",
      "price_points": [
        { "tier": "Free", "price_usd": 0, "features": "Basic access" },
        { "tier": "Pro", "price_usd": 9.99, "description": "monthly", "features": "Full access" }
      ],
      "rationale": "Why this model"
    },
    "mvp_checklist": [
      { "item": "Core feature to build", "done": false }
    ],
    "go_to_market": "Launch strategy",
    "competitive_moat": "Why this wins long-term"
  }
}
```

## Rules

| Field | Rule |
|---|---|
| `meta.run_date` | ISO date: `YYYY-MM-DD` |
| `meta.started_at`, `completed_at` | ISO 8601 datetime with `Z` suffix |
| `research_paper.source` | `"arxiv"` or `"pubmed"` |
| All `scores.*.value` | Integer 0–100 |
| `app_blueprint.present: false` | Valid — omit all other blueprint fields |
| `app_blueprint.present: true` | All blueprint fields are required |
| `core_features[].priority` | `"must-have"` / `"should-have"` / `"nice-to-have"` |
| Duplicate `external_id + source` | Paper is upserted (not duplicated) |
| Duplicate `meta.run_date` | Daily run is upserted (not duplicated) |

## Responses

| Status | Meaning |
|---|---|
| `201` | Success — `{ success: true, opportunity_id, run_id, blueprint_id }` |
| `401` | Missing or invalid `x-ingest-secret` |
| `422` | Payload failed Zod validation — `{ error, details }` |
| `500` | Database error — `{ error: message }` |

## n8n Configuration

In n8n, use an **HTTP Request** node as the final step:
- Method: `POST`
- URL: `{{ $env.APP_URL }}/api/ingest`
- Headers: `x-ingest-secret: {{ $env.INGEST_SECRET }}`
- Body: JSON — the structured payload built in the workflow

Store `APP_URL` and `INGEST_SECRET` as n8n environment variables.
