'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import type { Opportunity } from '@/lib/types'
import { ScoreRing } from '@/components/scores/ScoreRing'
import { ScoreBar } from '@/components/scores/ScoreBar'
import { Pill } from '@/components/ui/Pill'
import { DailyLabel } from './DailyLabel'
import { getScoreTier, SCORE_TIER_COLORS } from '@/lib/utils/scores'

interface FeaturedOpportunityProps {
  opportunity: Opportunity
}

const TIER_LABELS: Record<string, string> = {
  low: 'Low Signal',
  moderate: 'Moderate Signal',
  strong: 'Strong Signal',
  exceptional: 'Exceptional Signal',
}

export function FeaturedOpportunity({ opportunity }: FeaturedOpportunityProps) {
  const { scores } = opportunity
  const tier = getScoreTier(scores.composite)
  const tierColors = SCORE_TIER_COLORS[tier]

  return (
    <Link href={`/idea/${opportunity.id}`} className="block group">
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-2xl border border-border bg-surface"
      >
        {/* Top accent line */}
        <div className="h-[2px] bg-gradient-to-r from-brand-primary via-brand-accent to-transparent" />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr,340px]">
          {/* Left — editorial content */}
          <div className="p-8 md:p-10 lg:p-12">
            {/* Meta line */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-text-muted">
                Featured Opportunity
              </span>
              <span className="h-px flex-1 bg-border" />
              {opportunity.featuredDate && (
                <DailyLabel date={opportunity.featuredDate} />
              )}
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl md:text-4xl lg:text-5xl font-serif text-text-primary leading-[1.1] mb-4 group-hover:text-brand-primary transition-colors duration-300"
            >
              {opportunity.title}
            </motion.h2>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-lg text-text-secondary leading-relaxed mb-8 max-w-prose"
            >
              {opportunity.tagline}
            </motion.p>

            {/* Inline score bars */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 mb-8 max-w-lg"
            >
              <ScoreBar value={scores.demand} label="Demand" />
              <ScoreBar value={scores.innovation} label="Innovation" />
              <ScoreBar value={scores.impact} label="Impact" />
              <ScoreBar value={scores.trendAlignment} label="Trend" />
            </motion.div>

            {/* Tags */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="flex flex-wrap gap-2"
            >
              {opportunity.wellnessDomain && (
                <Pill className="border-brand-primary/30 text-brand-primary bg-brand-light">
                  {opportunity.wellnessDomain}
                </Pill>
              )}
              {opportunity.tags.slice(0, 4).map((tag) => (
                <Pill key={tag}>{tag}</Pill>
              ))}
            </motion.div>

            {/* Research source */}
            {opportunity.paper && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.4 }}
                className="mt-8 pt-6 border-t border-border text-xs text-text-muted"
              >
                Research basis:{' '}
                <span className="text-text-secondary font-medium">
                  {opportunity.paper.title.length > 100
                    ? opportunity.paper.title.slice(0, 100) + '...'
                    : opportunity.paper.title}
                </span>
                {' '}
                <span className="uppercase font-mono text-[10px]">[{opportunity.paper.source}]</span>
              </motion.p>
            )}
          </div>

          {/* Right — score display panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center justify-center p-10 lg:p-12 border-t lg:border-t-0 lg:border-l border-border bg-muted/30"
          >
            {/* Decorative radial gradient */}
            <div
              className="absolute inset-0 opacity-[0.04] pointer-events-none"
              style={{
                background: `radial-gradient(circle at center, ${tierColors.hex} 0%, transparent 70%)`,
              }}
            />

            <ScoreRing value={scores.composite} size="lg" />
            <div className="mt-4 text-center">
              <span className={`inline-flex items-center gap-1.5 text-xs font-medium rounded-full px-3 py-1 ${tierColors.bg} ${tierColors.text}`}>
                {TIER_LABELS[tier]}
              </span>
              <p className="text-xs text-text-muted mt-2">Composite Opportunity Score</p>
            </div>

            {/* Compact dimension readout */}
            <div className="mt-8 w-full space-y-2.5">
              {[
                { label: 'Monetization', value: scores.monetization },
                { label: 'Competition', value: scores.competition },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between text-xs">
                  <span className="text-text-muted">{label}</span>
                  <span className="font-mono font-medium text-text-secondary">{value}</span>
                </div>
              ))}
            </div>

            {/* CTA hint */}
            <div className="mt-8 flex items-center gap-1.5 text-xs text-text-muted group-hover:text-brand-primary transition-colors">
              <span>View full analysis</span>
              <svg className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </motion.div>
        </div>
      </motion.article>
    </Link>
  )
}
