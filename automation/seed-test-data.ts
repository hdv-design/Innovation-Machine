/**
 * Seed script — POST test payloads to /api/ingest
 *
 * Usage: npx tsx automation/seed-test-data.ts
 *
 * Requirements:
 *   - App must be running at APP_URL (default: http://localhost:3000)
 *   - INGEST_SECRET must match your .env.local value
 */

const APP_URL = process.env.APP_URL ?? 'http://localhost:3000'
const INGEST_SECRET = process.env.INGEST_SECRET ?? 'dev-secret-replace-me'

const seeds = [
  {
    meta: {
      run_date: '2026-03-01',
      started_at: '2026-03-01T06:00:00Z',
      completed_at: '2026-03-01T06:04:12Z',
      duration_ms: 252000,
      workflow_version: '1.0.0',
      papers_fetched: 15,
      papers_considered: 15,
      model_used: 'gpt-4o',
    },
    research_paper: {
      external_id: 'seed-2403-00001',
      source: 'arxiv',
      title: 'Biofeedback-Assisted Mindfulness Reduces Cortisol Reactivity in Occupational Stress',
      abstract: 'This randomised controlled trial examined the effect of combining real-time HRV biofeedback with mindfulness practice on cortisol reactivity in office workers under acute occupational stress.',
      authors: ['Smith, J.', 'Lee, K.', 'Patel, A.'],
      published_date: '2026-02-15',
      url: 'https://arxiv.org/abs/2403.00001',
      doi: null,
      categories: ['q-bio.NC', 'cs.HC'],
      research_question: 'Does real-time biofeedback combined with mindfulness reduce cortisol response under acute occupational stress?',
      research_method: 'Randomised controlled trial, 8-week intervention, parallel groups',
      research_sample: '127 full-time office workers aged 25–55, balanced gender split',
      research_finding: 'The biofeedback + mindfulness group showed 34% lower cortisol reactivity vs control (p<0.01), with sustained effects at 3-month follow-up',
      research_limitations: 'Single-site study, self-reported work stress measures, no active control arm',
    },
    opportunity: {
      title: 'Calm Signal',
      tagline: 'Wearable-connected stress coaching that responds to your biology, not a timer',
      description: 'Calm Signal is a mobile app that pairs with consumer heart rate wearables to detect stress onset in real time, then delivers personalised mindfulness micro-sessions calibrated to the user\'s physiological state. Unlike scheduled meditation apps, Calm Signal intervenes only when the body signals it needs to — making the practice feel effortless and contextually relevant.',
      target_user: 'Knowledge workers aged 25–45 who own a wearable and experience chronic occupational stress',
      problem_statement: 'Scheduled meditation apps fail high-stress workers because the intervention arrives at arbitrary times, not when stress is actually elevated',
      proposed_solution: 'Passive biofeedback monitoring via wearable + ML-triggered micro-mindfulness sessions personalised to the user\'s stress signature',
      risk_considerations: 'Wearable API access is device-fragmented; real-time HRV accuracy varies by device; regulatory grey area if marketed as a health intervention. Must position as wellness/stress support tool, not medical device.',
      proof_plan: 'Recruit 50 beta users via ProductHunt, integrate Apple Watch HRV + Garmin Connect, run 30-day cohort study tracking self-reported stress scores against session triggers. Success = >60% week-3 retention.',
      tags: ['mental-wellness', 'wearables', 'mindfulness', 'stress', 'b2c'],
      wellness_domain: 'stress',
      scores: {
        innovation: { value: 78, rationale: 'Biofeedback-triggered mindfulness is novel relative to app store — no dominant player in reactive (vs scheduled) mindfulness space' },
        demand: { value: 85, rationale: 'Occupational stress is a top-5 health concern globally; wearable ownership in target demographic is ~60% and growing' },
        competition: { value: 70, rationale: 'Headspace/Calm dominate scheduled meditation; reactive biofeedback niche has no clear category leader' },
        monetization: { value: 72, rationale: 'Clear B2C subscription model; B2B EAP channel also viable; LTV strong if retention holds past 30 days' },
        impact: { value: 82, rationale: 'Occupational stress costs US employers $300B/yr; meaningful population-level impact if product achieves scale' },
        trend_alignment: { value: 88, rationale: 'Wearable health trend accelerating; corporate wellness spending up; biometric-personalised UX is a 2025–2027 product wave' },
        composite: { value: 80, rationale: 'Strong across all six dimensions with particularly high trend alignment and demand scores' },
      },
    },
    app_blueprint: {
      present: true,
      app_name: 'Calm Signal',
      app_tagline: 'Stress relief that knows when you need it',
      core_features: [
        { name: 'Biofeedback Monitor', description: 'Continuous passive HRV + heart rate monitoring via wearable SDK', priority: 'must-have' },
        { name: 'Stress Detection Engine', description: 'On-device ML model classifying stress state from HRV variability patterns', priority: 'must-have' },
        { name: 'Micro-Session Library', description: '60–180 second guided mindfulness sessions matched to stress intensity tier', priority: 'must-have' },
        { name: 'Progress Dashboard', description: 'Weekly stress trend charts, session completion rate, cortisol proxy score', priority: 'should-have' },
        { name: 'Team Mode', description: 'Aggregate anonymous team stress metrics for HR/team leads', priority: 'nice-to-have' },
      ],
      user_personas: [
        { name: 'Alex', role: 'Senior Product Manager', age_range: '32–40', pain: 'Back-to-back meetings spike stress but scheduled apps interrupt at wrong moments', goal: 'Manage stress without adding structure to an already over-structured day' },
      ],
      tech_stack: {
        frontend: 'React Native (Expo)',
        backend: 'Supabase (Auth + Postgres + Edge Functions)',
        ml: 'TensorFlow Lite (on-device HRV classification)',
        infra: 'Vercel (web dashboard) + Supabase Edge Functions',
        integrations: ['Apple HealthKit', 'Garmin Connect IQ', 'Fitbit Web API'],
      },
      monetization_model: {
        type: 'freemium-subscription',
        price_points: [
          { tier: 'Free', price_usd: 0, features: '7 sessions/month, basic dashboard' },
          { tier: 'Pro', price_usd: 9.99, description: 'monthly', features: 'Unlimited sessions, full history, wearable sync' },
          { tier: 'Team', price_usd: 7.99, description: 'per seat/month, min 10', features: 'All Pro + team analytics' },
        ],
        rationale: 'Freemium drives organic growth; Pro conversion target 8–12%; Team channel unlocks B2B revenue without a dedicated sales team',
      },
      mvp_checklist: [
        { item: 'Apple Watch HRV integration via HealthKit', done: false },
        { item: 'Basic stress state classifier (3 tiers: low/medium/high)', done: false },
        { item: '10-session mindfulness content library', done: false },
        { item: 'Push notification trigger on stress detection', done: false },
        { item: 'User onboarding + wearable pairing flow', done: false },
        { item: 'Simple 7-day streak + history view', done: false },
      ],
      go_to_market: 'ProductHunt launch → Reddit r/productivity + r/Stress + r/QuantifiedSelf → B2B pilot with 2–3 mid-size tech companies via founder network',
      competitive_moat: 'Reactive trigger model creates habitual use loop that scheduled apps cannot replicate; proprietary user HRV baseline data deepens personalisation over time',
    },
  },
  {
    meta: {
      run_date: '2026-03-02',
      started_at: '2026-03-02T06:00:00Z',
      completed_at: '2026-03-02T06:03:45Z',
      duration_ms: 225000,
      workflow_version: '1.0.0',
      papers_fetched: 12,
      papers_considered: 12,
      model_used: 'gpt-4o',
    },
    research_paper: {
      external_id: 'seed-pubmed-00002',
      source: 'pubmed',
      title: 'Implementation Intentions and Habit Formation in Sleep Hygiene Interventions',
      abstract: 'A meta-analysis of 24 RCTs examining whether if-then implementation intentions improve adherence to sleep hygiene behaviours compared to general goal-setting.',
      authors: ['Chen, R.', 'Müller, S.'],
      published_date: '2026-01-20',
      url: 'https://pubmed.ncbi.nlm.nih.gov/seed-00002/',
      doi: '10.1234/sleep.2026.002',
      categories: ['sleep', 'behaviour-change'],
      research_question: 'Do implementation intentions outperform general goal-setting for sleep hygiene adherence?',
      research_method: 'Meta-analysis of 24 RCTs with 6,200 total participants',
      research_sample: '6,200 adults across 24 studies, mixed clinical and community samples',
      research_finding: 'If-then plans showed 2.3× higher adherence to sleep hygiene behaviours at 6 weeks (d=0.71, 95% CI 0.54–0.89)',
      research_limitations: 'Heterogeneity across studies; short follow-up periods; limited long-term data',
    },
    opportunity: {
      title: 'Sleep Architect',
      tagline: 'Personalised if-then sleep plans that actually stick',
      description: 'Sleep Architect uses implementation intention science to help users design specific, actionable sleep routines. Instead of generic "good sleep hygiene" advice, it builds contextual trigger-response pairs ("When my phone alarm sounds at 9 PM, I will dim the lights and close my laptop") that are 2× more likely to become habits.',
      target_user: 'Adults 25–45 with inconsistent sleep schedules who have tried and failed sleep apps before',
      problem_statement: 'Generic sleep advice doesn\'t change behaviour because it lacks specificity and situational cues',
      proposed_solution: 'Guided if-then plan builder that creates personalised implementation intentions anchored to existing triggers in the user\'s environment',
      risk_considerations: 'Not a medical sleep disorder treatment. Must avoid claims about treating insomnia or sleep apnoea. Users with clinical sleep disorders should be directed to healthcare providers.',
      proof_plan: 'Run a 4-week waitlist beta with 100 users. Measure: (1) plan completion rate, (2) self-reported sleep consistency at week 4, (3) app-open rate after day 7. Target: 65% day-7 retention.',
      tags: ['sleep', 'habit-formation', 'behaviour-change', 'wellness'],
      wellness_domain: 'sleep',
      scores: {
        innovation: { value: 65, rationale: 'Implementation intentions are well-researched but underused in consumer sleep apps — moderate novelty' },
        demand: { value: 80, rationale: 'Sleep dysfunction affects ~35% of adults; high search volume and App Store competition confirms demand' },
        competition: { value: 55, rationale: 'Sleep app market is crowded (Sleep Cycle, Calm, Headspace); differentiation on science-backed habit formation is real but needs positioning' },
        monetization: { value: 75, rationale: 'Strong subscription model; potential for employer wellness channel; in-app coaching upsell' },
        impact: { value: 78, rationale: 'Sleep quality improvements have downstream effects on mental health, productivity, cardiovascular health' },
        trend_alignment: { value: 72, rationale: 'Sleep tech trend strong; wearable sleep tracking creating demand for actionable coaching layer' },
        composite: { value: 72, rationale: 'Strong demand and impact scores offset by competitive crowding; differentiation story must be sharp' },
      },
    },
    app_blueprint: { present: false },
  },
  {
    meta: {
      run_date: '2026-03-03',
      started_at: '2026-03-03T06:00:00Z',
      completed_at: '2026-03-03T06:05:00Z',
      duration_ms: 300000,
      workflow_version: '1.0.0',
      papers_fetched: 20,
      papers_considered: 20,
      model_used: 'gpt-4o',
    },
    research_paper: {
      external_id: 'seed-2403-00003',
      source: 'arxiv',
      title: 'Micro-Recovery Interventions and Cognitive Resilience: A Workplace Field Study',
      abstract: 'Field study of 3-minute structured micro-recovery breaks in knowledge workers, examining effects on afternoon cognitive performance, emotional regulation, and end-of-day burnout scores.',
      authors: ['Tanaka, M.', 'Owusu, B.', 'Rivera, C.'],
      published_date: '2026-02-28',
      url: 'https://arxiv.org/abs/2403.00003',
      doi: null,
      categories: ['cs.HC', 'q-bio.PE'],
      research_question: 'Do 3-minute structured micro-recovery breaks improve afternoon cognitive performance and reduce burnout in knowledge workers?',
      research_method: 'Within-subject field study, 3-week crossover design, real workplace setting',
      research_sample: '89 knowledge workers at 3 companies, ages 24–52',
      research_finding: 'Micro-recovery group showed 22% improvement in afternoon cognitive task performance and 31% lower end-of-day burnout scores. Effects compounded across the week.',
      research_limitations: 'Self-selection into high-performing team; Hawthorne effect possible; no follow-up beyond 3 weeks',
    },
    opportunity: {
      title: 'Restore',
      tagline: 'The 3-minute micro-recovery ritual for deep-work professionals',
      description: 'Restore is a structured recovery app for knowledge workers that delivers science-backed 3-minute breaks at optimal points in the workday. Each break uses a rotating protocol (breathwork, cognitive offloading, eye rest, micro-movement) calibrated to time-of-day and self-reported energy state. The app integrates with calendar APIs to insert breaks at natural transition points.',
      target_user: 'Remote and hybrid knowledge workers aged 24–45 who experience afternoon energy crashes and end-of-day exhaustion',
      problem_statement: 'Knowledge workers skip recovery breaks because they feel like lost productivity — but skipping them reduces afternoon output by 22%',
      proposed_solution: 'Calendar-integrated micro-recovery scheduler that frames breaks as performance tools, not wellness add-ons, with 3-minute structured protocols',
      risk_considerations: 'Not a burnout treatment. Should not be marketed to individuals with clinical burnout or major depressive disorder without appropriate disclaimers. Calendar integration requires handling OAuth tokens securely.',
      proof_plan: 'Partner with 3 remote-first companies for a 30-day pilot. Track: calendar integration rate, break completion rate, self-reported afternoon energy (daily 10-second survey). Target: >70% break completion at week 3.',
      tags: ['resilience', 'burnout', 'productivity', 'b2b', 'wellness'],
      wellness_domain: 'resilience',
      scores: {
        innovation: { value: 72, rationale: 'Micro-recovery as a productivity frame is novel; calendar integration angle differentiates from meditation apps' },
        demand: { value: 83, rationale: 'Remote work burnout is a top-3 employer concern post-2020; B2B EAP and wellbeing budget demand is strong' },
        competition: { value: 68, rationale: 'Headspace for Work and Calm Business present but focus on meditation, not structured micro-recovery' },
        monetization: { value: 80, rationale: 'Strong B2B channel (EAP, wellbeing budgets); seat-based pricing; clear ROI story on productivity and retention' },
        impact: { value: 86, rationale: 'Burnout costs US employers $125–190B/yr; compounding micro-recovery effects have significant population-level potential' },
        trend_alignment: { value: 85, rationale: 'Remote work normalisation, mental health destigmatisation, and productivity science all converging' },
        composite: { value: 82, rationale: 'Exceptional impact and strong B2B monetisation make this a standout opportunity' },
      },
    },
    app_blueprint: { present: false },
  },
]

async function seed() {
  console.log(`Seeding ${seeds.length} test opportunities to ${APP_URL}`)

  for (const payload of seeds) {
    const res = await fetch(`${APP_URL}/api/ingest`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-ingest-secret': INGEST_SECRET,
      },
      body: JSON.stringify(payload),
    })

    const json = await res.json()

    if (res.ok) {
      console.log(`✓ ${payload.meta.run_date} — ${payload.opportunity.title} (id: ${json.opportunity_id})`)
    } else {
      console.error(`✗ ${payload.meta.run_date} — ${payload.opportunity.title}`)
      console.error('  Status:', res.status)
      console.error('  Error:', JSON.stringify(json, null, 2))
    }
  }

  console.log('\nDone. Start the dev server and visit http://localhost:3000 to see the feed.')
}

seed().catch(console.error)
