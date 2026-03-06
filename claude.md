# CLAUDE.md — n8n to App Project

## Project Purpose

This system transforms innovative research — sourced and orchestrated through n8n — into scored product opportunities, then into fully designed, production-ready web applications. The goal is not automation for its own sake. It is a repeatable pipeline: structured intelligence in, real product out.

---

## System Architecture

Three layers. Strict separation. No bleed between them.

```
n8n (Automation)  →  LLM (Intelligence)  →  Next.js App (Interface)
```

**Layer 1 — n8n (Automation Backbone)**
- Owns all scheduling, API ingestion, data normalization, LLM orchestration, and signal enrichment
- Returns structured JSON via webhook
- The app never contains automation logic
- n8n must: accept clean input, return predictable output, be webhook-ready

**Layer 2 — Research + Opportunity Engine (LLM)**
- Converts research into product opportunities
- For each cycle: pulls research, extracts payload, generates one product idea, screens signals, computes scores
- Output is structured opportunity intelligence, not raw ideas

**Layer 3 — Web Application (Interface)**
- Receives structured output from n8n
- Stores it in Supabase
- Displays it in a designed, editorial UI
- Contains no automation or scoring logic

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js (App Router) |
| Language | TypeScript |
| UI | React + Tailwind CSS |
| Database + Auth | Supabase |
| Source control | GitHub |
| Hosting | Vercel |

---

## n8n Contract

The app treats n8n as an external service. The contract:

- n8n sends a POST to a webhook endpoint in the app
- Payload is structured JSON matching the opportunity schema (see Scoring below)
- The app validates, stores, and displays — nothing else
- Never add scheduling, polling, or data transformation logic to the app
- If the n8n output changes shape, update the n8n workflow first, then update the app's schema

---

## Scoring Model

Every opportunity must include all six scores plus a composite. Scores are modular — each is computed independently in n8n.

| Score | What it measures |
|---|---|
| Innovation Score | How novel the idea is relative to existing solutions |
| Demand Score | Evidence of real market need |
| Competition Score | Density and strength of existing competition (lower = better) |
| Monetization Score | Clarity of a revenue model |
| Impact Score | Potential scale of positive outcome |
| Trend Alignment Score | Alignment with current directional momentum |
| **Composite Opportunity Score** | Weighted combination of the above |

Scoring must be transparent. Display individual scores alongside the composite. Never collapse them into a single number without showing the breakdown.

---

## Research Payload Structure

Each opportunity originates from a research finding. The payload must include:

- `question` — the research question addressed
- `method` — how the research was conducted
- `sample` — size and type of sample
- `finding` — the core result
- `limitations` — known weaknesses in the research

These fields appear alongside the product idea and scores in the UI.

---

## Design-First Rule

Before writing any UI code, define:

1. Screen structure — what screens exist and what each one does
2. Component system — reusable components and their props
3. Layout hierarchy — how information is organized spatially
4. Visual system — spacing scale, typography scale, score visualization
5. Design decisions — document the rationale in `/design`

The UI must feel: **editorial, clean, structured, trustworthy, data-forward.**

This is not a dashboard. It is a product.

Each opportunity card or detail view must clearly surface:
- Innovation score
- Market opportunity score
- Research source
- Risk considerations
- Proof plan

---

## Repository Structure

```
/app              — Next.js app (routes, pages, layouts)
/components       — Reusable UI components
/lib              — Utilities, Supabase client, type definitions
/automation       — Exported n8n workflows, webhook contracts, notes
/design           — Screen definitions, component decisions, visual system docs
claude.md         — This file
```

Keep this structure. Do not add top-level folders without a clear reason.

---

## Development Flow

For every new app or feature:

1. Review the n8n workflow — confirm input/output is clean and predictable
2. Define the webhook endpoint and expected payload shape
3. Define screens and components (design-first)
4. Build locally
5. Connect to n8n webhook
6. Test with live responses
7. Push to GitHub
8. Deploy via Vercel (auto-deploys from main branch)

All changes flow: **Local → GitHub → Vercel**

Never deploy directly. Never bypass GitHub.

---

## Core Principles

**Do:**
- Separate n8n logic from app logic completely
- Build real, usable products — not prototypes
- Make scoring visible and modular
- Define design before implementing UI
- Keep components small and composable
- Use TypeScript strictly — no `any`
- Validate webhook payloads at the boundary

**Do not:**
- Put automation, cron logic, or API polling inside the app
- Build UI without first defining the screen and component structure
- Collapse scores into a single opaque number
- Add complexity without a concrete reason
- Over-engineer — simplest solution that works is correct

---

## Long-Term Direction

This system should evolve into:

- A ranked opportunity dashboard (searchable, filterable by score)
- An innovation database (historical record of all processed research)
- A venture scouting engine (pattern recognition across opportunities)
- A repeatable productization pipeline (each workflow can become its own app)

Build with that trajectory in mind. Every architectural decision should support — or at least not block — this direction.

---

## Available Tools for n8n Workflow Development

Claude has access to two tools for building and managing n8n workflows. Use both actively — do not just describe what to do, build it.

---

### 1. n8n MCP Server (`n8n-mcp`)

Source: https://github.com/czlonkowski/n8n-mcp

An MCP server that gives Claude direct access to the n8n node ecosystem and (when configured with credentials) full workflow management over a live n8n instance.

**Connected instance:** https://hannadevries.app.n8n.cloud
**Credentials:** `N8N_API_URL` and `N8N_API_KEY` — stored in Claude memory, not here. Do not add the API key to this file.

**Two operating modes:**

| Mode | What's available | Requirements |
|---|---|---|
| Documentation only | Node search, node specs, templates, validation | None |
| Full workflow management | All of the above + create, update, execute, delete workflows | `N8N_API_URL` + `N8N_API_KEY` |

**Key tools available:**

- `search_nodes` — Search 1,084+ n8n nodes by name, description, or category. Use this first when identifying which nodes to use.
- `get_node` — Get full node spec (properties, operations, required fields). Use `detail: 'standard'` by default, `'full'` when debugging.
- `n8n_list_workflows` — List all workflows in the connected n8n instance
- `n8n_get_workflow` — Retrieve a specific workflow's full configuration
- `n8n_create_workflow` — Create a new workflow with nodes and connections
- `n8n_update_workflow` — Modify an existing workflow
- `n8n_execute_workflow` — Trigger a workflow and see output
- `n8n_delete_workflow` — Delete a workflow

Also provides access to 2,709 workflow templates and 2,646 pre-extracted real-world configurations.

**Rules:**
- Never build a workflow from memory — always use `search_nodes` and `get_node` to get accurate node specs before creating
- Test with `n8n_execute_workflow` before confirming the payload shape to the app layer
- Never modify a production workflow directly — create a copy, test, then update

---

### 2. n8n Skills (`n8n-skills`)

Source: https://github.com/czlonkowski/n8n-skills

7 Claude Code skills that encode expert n8n knowledge. They activate automatically based on what is being asked — no manual invocation needed. Multiple skills compose together for complex tasks.

| Skill | Activates when... |
|---|---|
| `n8n-mcp-tools-expert` | Using any MCP tool — covers tool selection, node type formats, 40+ MCP tools (highest priority) |
| `n8n-workflow-patterns` | Building a workflow — covers webhook, HTTP API, database, AI agent, scheduled task patterns |
| `n8n-expression-syntax` | Writing `{{ }}` expressions — covers `$json`, `$node`, `$now`, common mistakes |
| `n8n-node-configuration` | Configuring nodes — covers property dependencies, operation-specific requirements, AI connections |
| `n8n-validation-expert` | Validating or debugging — covers 9 error types, auto-sanitization, false positives |
| `n8n-code-javascript` | Writing Code nodes in JS — covers data access, return format, built-in functions |
| `n8n-code-python` | Writing Code nodes in Python — covers limitations, data access, standard library |

**Important defaults from n8n Skills:**
- Code nodes: use "Run Once for All Items" mode by default
- JavaScript in Code nodes: always return `[{json: {...}}]`
- 39% of validation failures come from empty code or missing return statements — check these first

---

### Using Both Together

When asked to build or modify an n8n workflow:

1. **Skills activate automatically** — they inform how to approach the task
2. **Use `search_nodes`** to identify the right nodes for the job
3. **Use `get_node`** to get accurate specs before configuring anything
4. **Use `n8n_create_workflow` or `n8n_update_workflow`** to build it directly in the instance
5. **Use `n8n_execute_workflow`** to test and confirm the output payload
6. **Only after confirming the payload shape** — update any app-layer schema or UI

Never describe a workflow in theory when these tools are available. Build it, test it, confirm it.

---

## Working with Claude

When given a new task in this project:

1. Re-read this file first if context is unclear
2. Identify which layer the task belongs to (n8n / LLM / App)
3. Never mix layer responsibilities
4. Ask for the n8n workflow or JSON payload before building any UI that depends on it
5. Propose screen structure before writing component code
6. Flag any scoring or payload inconsistencies before proceeding
