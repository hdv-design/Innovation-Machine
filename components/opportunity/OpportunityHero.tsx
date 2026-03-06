import type { Opportunity } from '@/lib/types'
import { CompositeScore } from '@/components/scores/CompositeScore'
import { DailyLabel } from '@/components/feed/DailyLabel'
import { Pill } from '@/components/ui/Pill'

interface OpportunityHeroProps {
  opportunity: Opportunity
}

export function OpportunityHero({ opportunity }: OpportunityHeroProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-10 py-8">
      {/* Text side */}
      <div className="flex-1 min-w-0">
        {opportunity.featuredDate && (
          <DailyLabel date={opportunity.featuredDate} className="mb-4" />
        )}
        <h1 className="text-4xl font-serif text-text-primary leading-tight mb-3">
          {opportunity.title}
        </h1>
        <p className="text-lg text-text-secondary leading-relaxed mb-5">
          {opportunity.tagline}
        </p>
        <div className="flex flex-wrap gap-2">
          {opportunity.wellnessDomain && (
            <Pill className="border-brand-primary/30 text-brand-primary bg-brand-light">
              {opportunity.wellnessDomain}
            </Pill>
          )}
          {opportunity.tags.map((tag) => (
            <Pill key={tag}>{tag}</Pill>
          ))}
        </div>
      </div>

      {/* Score side */}
      <div className="md:pt-4 shrink-0">
        <CompositeScore
          value={opportunity.scores.composite}
          rationale={opportunity.rationales.composite}
          size="lg"
          showRationale
        />
      </div>
    </div>
  )
}
