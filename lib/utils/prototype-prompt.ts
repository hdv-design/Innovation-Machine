import type { AppBlueprint } from '@/lib/types'

/**
 * Builds the Claude prompt for generating an initial prototype.
 */
export function buildGenerationPrompt(blueprint: AppBlueprint): string {
  const featureList = blueprint.coreFeatures
    .map((f, i) => `${i + 1}. **${f.name}** (${f.priority}): ${f.description}`)
    .join('\n')

  const personaList = blueprint.userPersonas
    .map((p) => `- **${p.name}**, ${p.role}${p.ageRange ? ` (${p.ageRange})` : ''}. Pain: ${p.pain}. Goal: ${p.goal}.`)
    .join('\n')

  const techContext = [
    blueprint.techStack.frontend && `Frontend: ${blueprint.techStack.frontend}`,
    blueprint.techStack.backend && `Backend: ${blueprint.techStack.backend}`,
    blueprint.techStack.integrations?.length && `Integrations: ${blueprint.techStack.integrations.join(', ')}`,
  ].filter(Boolean).join(' | ')

  const pricingContext = blueprint.monetizationModel?.priceTiers?.length
    ? blueprint.monetizationModel.priceTiers
        .map((t) => `${t.tier}: $${t.priceUsd}${t.description ? `/${t.description}` : ''}`)
        .join(', ')
    : ''

  return `You are a world-class UI/UX designer and frontend engineer specialising in high-fidelity interactive product prototypes.

Generate a single, fully self-contained HTML file — a polished, FULLY INTERACTIVE prototype of the app described below. It will be shown inside a sandboxed iframe to investors and product teams. It must look real and every button and navigation element must work.

## App Details
**Name:** ${blueprint.appName}
**Tagline:** ${blueprint.appTagline}
**Competitive moat:** ${blueprint.competitiveMoat}
**Go-to-market:** ${blueprint.goToMarket}
${techContext ? `**Tech context:** ${techContext}` : ''}
${pricingContext ? `**Pricing:** ${pricingContext}` : ''}

## Core Features
${featureList}

## Target Users
${personaList}

---

## Required Screens (exactly 5)

Each screen is a \`<div class="screen" id="SCREEN_ID">\`. Only one is visible at a time.

1. **id="onboarding"** — Welcome screen. Bold app name + tagline, 2–3 benefit bullets, large primary CTA ("Get Started"). Clicking CTA calls \`showScreen('home')\`.
2. **id="home"** — Main dashboard after sign-in. Pre-populated with realistic demo data. Has 2–3 actionable cards or list items that navigate to feature or detail screens when tapped.
3. **id="feature"** — The primary feature screen. Full UI for the #1 core feature. Include a realistic interactive element: a start/stop button, a toggle, a slider, a timer, or similar — something that visually responds to clicks.
4. **id="detail"** — A drill-down from home or feature (session detail, insight view, item detail). Has a Back button that calls \`showScreen('home')\` or \`showScreen('feature')\`.
5. **id="profile"** — User profile / settings. Show name "Alex", subscription tier, key stats, a toggle or preference switch.

---

## JavaScript Architecture — CRITICAL

Use this EXACT pattern. All JS goes in one \`<script>\` tag before \`</body>\`. Do NOT use addEventListener for navigation — use \`onclick\` attributes directly on HTML elements.

\`\`\`javascript
var currentScreen = 'onboarding';

function showScreen(id) {
  var screens = document.querySelectorAll('.screen');
  for (var i = 0; i < screens.length; i++) {
    screens[i].style.display = 'none';
  }
  document.getElementById(id).style.display = 'block';
  currentScreen = id;

  // Update nav highlights
  var navItems = document.querySelectorAll('[data-nav]');
  for (var j = 0; j < navItems.length; j++) {
    navItems[j].classList.remove('active');
    if (navItems[j].getAttribute('data-nav') === id) {
      navItems[j].classList.add('active');
    }
  }
}

// Call immediately — no DOMContentLoaded needed since script is at end of body
showScreen('onboarding');
\`\`\`

Every navigation button and tab must use \`onclick\` directly:
\`\`\`html
<button onclick="showScreen('home')">Get Started</button>
<div class="tab" data-nav="home" onclick="showScreen('home')">Home</div>
\`\`\`

For interactive elements in feature screens, use simple toggle functions:
\`\`\`javascript
var isActive = false;
function toggleFeature() {
  isActive = !isActive;
  var btn = document.getElementById('feature-btn');
  var status = document.getElementById('feature-status');
  if (isActive) {
    btn.textContent = 'Stop Session';
    btn.style.background = 'var(--color-accent)';
    status.textContent = 'Active — monitoring...';
    status.style.color = 'var(--color-primary)';
  } else {
    btn.textContent = 'Start Session';
    btn.style.background = 'var(--color-primary)';
    status.textContent = 'Ready';
    status.style.color = 'var(--color-muted)';
  }
}
\`\`\`

---

## Navigation Layout

**Mobile (< 768px)**: Fixed bottom tab bar, height 64px. 4–5 tabs with SVG icon + label. Active tab uses \`--color-primary\`. Each tab has \`data-nav="SCREEN_ID"\` and \`onclick="showScreen('SCREEN_ID')"\`.

**Desktop (≥ 768px)**: Left sidebar, width 220px, full height. Nav items listed vertically. Content area fills remaining width. Same \`data-nav\` + \`onclick\` pattern.

Both layouts: give the app a top-of-screen header with app name/logo on home and feature screens.

---

## Visual Design

- Coherent palette derived from the app's domain (wellness = soft greens/teals, sleep = deep navy/warm, productivity = clean blues). Define at top of \`<style>\`:
  \`--color-primary\`, \`--color-bg\`, \`--color-surface\`, \`--color-text\`, \`--color-muted\`, \`--color-accent\`, \`--radius\`
- System font: \`-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif\`
- Size scale: 26px titles, 18px subtitles, 15px body, 12px captions
- Cards: \`background: var(--color-surface); border-radius: var(--radius); box-shadow: 0 1px 4px rgba(0,0,0,0.08); padding: 20px\`
- Buttons: filled primary, \`:hover\` darkens by 10%, \`:active\` scale(0.97), cursor: pointer
- All interactive elements (\`button\`, \`.tab\`, \`.nav-item\`, clickable cards) must have \`cursor: pointer\` and visible \`:hover\` states

---

## Content Quality

- Real app name, feature names, persona names — NEVER Lorem Ipsum
- Demo data must feel authentic to the domain:
  - Specific numbers: "HRV: 58ms", "7-day streak", "3 sessions this week", "Score: 72"
  - Realistic dates: "Today, 9:14 AM", "Yesterday", "Mon Mar 3"
  - Named items: use the persona name and realistic data for their situation
- SVG charts: use \`<polyline>\` or \`<path>\` for sparklines/trend lines. No \`<canvas>\`.
- Progress bars, badges, status indicators: show non-trivial states (never 0% or empty)

---

## Technical Requirements

- Zero external dependencies. No CDN, no Google Fonts, no external images, no external scripts.
- All CSS in one \`<style>\` tag in \`<head>\`.
- All JS in one \`<script>\` tag immediately before \`</body>\`.
- Inline SVG for icons (24×24 viewBox, simple paths only).
- Must render and function correctly in: \`<iframe sandbox="allow-scripts allow-same-origin" srcDoc="...">\`

---

## Output

Return ONLY raw HTML. No markdown fences, no explanation, no comments outside the HTML.
Begin with \`<!DOCTYPE html>\` and end with \`</html>\`.`
}

/**
 * Builds the Claude prompt for refining an existing prototype.
 */
export function buildRefinementPrompt(
  currentHtml: string,
  instructions: string
): string {
  return `You are a world-class UI/UX designer and frontend engineer.

You will refine an existing self-contained HTML prototype based on the instructions below. Apply every instruction precisely. Do not change anything that the instructions do not mention.

## Refinement Instructions
${instructions}

## Rules
- Return ONLY the raw HTML of the updated prototype.
- Maintain all screens unless the instructions say to remove or replace one.
- Maintain the responsive layout (mobile bottom tab bar + desktop sidebar).
- Keep all navigation using \`onclick="showScreen('id')"\` attributes — do not switch to addEventListener.
- Keep all CSS in a single \`<style>\` tag in \`<head>\` and all JS in a single \`<script>\` tag before \`</body>\`.
- No external dependencies — no CDN links, no external images.
- Start with \`<!DOCTYPE html>\` and end with \`</html>\`.

## Current Prototype HTML
${currentHtml}`
}
