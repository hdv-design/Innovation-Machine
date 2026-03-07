import Link from 'next/link'
import type { Opportunity } from '@/lib/types'
import { CompositeScore } from '@/components/scores/CompositeScore'
import { ScoreBar } from '@/components/scores/ScoreBar'
import { DailyLabel } from './DailyLabel'
import { Pill } from '@/components/ui/Pill'
import { GlowingEffect } from '@/components/ui/glowing-effect'
import { cn } from '@/lib/utils/cn'

interface OpportunityCardProps {
  opportunity: Opportunity
  featured?: boolean
  className?: string
}

export function OpportunityCard({ opportunity, featured = false, className }: OpportunityCardProps) {
  const { scores } = opportunity

  return (
    <Link href={`/idea/${opportunity.id}`} className="block group">
      <article
        className={cn(
          'relative bg-surface border border-border rounded-xl p-6 transition-all duration-200',
          'group-hover:shadow-md group-hover:border-text-muted',
          featured && 'border-brand-primary/20 bg-brand-light/10',
          className
        )}
      >
        <GlowingEffect
          disabled={false}
          spread={30}
          proximity={64}
          inactiveZone={0.1}
          borderWidth={1.5}
        />
        <div className="flex items-start justify-between gap-4">
          {/* Main content */}
          <div className="flex-1 min-w-0">
            {opportunity.featuredDate && (
              <DailyLabel date={opportunity.featuredDate} className="mb-3" />
            )}

            <h2
              className={cn(
                'font-serif text-text-primary leading-snug mb-2 group-hover:text-brand-primary transition-colors',
                featured ? 'text-2xl' : 'text-xl'
              )}
            >
              {opportunity.title}
            </h2>

            <p className="text-base text-text-secondary leading-relaxed line-clamp-2 mb-4">
              {opportunity.tagline}
            </p>

            {/* Score preview (3 key dimensions) */}
            <div className="space-y-1.5 mb-4">
              <ScoreBar value={scores.demand} label="Demand" />
              <ScoreBar value={scores.innovation} label="Innovation" />
              <ScoreBar value={scores.trendAlignment} label="Trend" />
            </div>

            {/* Tags */}
            {opportunity.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {opportunity.tags.slice(0, 4).map((tag) => (
                  <Pill key={tag}>{tag}</Pill>
                ))}
              </div>
            )}
          </div>

          {/* Composite score ring */}
          <div className="shrink-0">
            <CompositeScore value={scores.composite} size={featured ? 'md' : 'sm'} />
          </div>
        </div>

        {/* Research source line */}
        {opportunity.paper && (
          <p className="mt-4 text-xs text-text-muted border-t border-border pt-3">
            Based on:{' '}
            <span className="font-medium text-text-secondary">
              {opportunity.paper.title.length > 80
                ? opportunity.paper.title.slice(0, 80) + '…'
                : opportunity.paper.title}
            </span>
            {' '}
            <span className="uppercase">[{opportunity.paper.source}]</span>
          </p>
        )}
      </article>
    </Link>
  )
}
