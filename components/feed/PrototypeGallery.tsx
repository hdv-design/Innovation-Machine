'use client'

import Link from 'next/link'
import { motion, type Variants } from 'framer-motion'
import type { OpportunityWithPrototype } from '@/lib/queries/opportunities'
import { PrototypeThumbnail } from './PrototypeThumbnail'
import { Pill } from '@/components/ui/Pill'
import { getScoreTier, SCORE_TIER_COLORS } from '@/lib/utils/scores'
import { cn } from '@/lib/utils/cn'

interface PrototypeGalleryProps {
  items: OpportunityWithPrototype[]
}

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
}

const card: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
}

export function PrototypeGallery({ items }: PrototypeGalleryProps) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {items.map((item) => (
        <motion.div key={item.id} variants={card}>
          <GalleryCard item={item} />
        </motion.div>
      ))}
    </motion.div>
  )
}

function GalleryCard({ item }: { item: OpportunityWithPrototype }) {
  const tier = getScoreTier(item.scores.composite)
  const tierColors = SCORE_TIER_COLORS[tier]
  const displayName = item.blueprintAppName ?? item.title

  return (
    <Link href={`/idea/${item.id}`} className="block group">
      <article className="relative rounded-xl border border-border bg-surface overflow-hidden transition-all duration-300 group-hover:shadow-lg group-hover:border-text-muted/40 group-hover:-translate-y-1">
        {/* Prototype preview */}
        {item.prototype ? (
          <PrototypeThumbnail
            html={item.prototype.html}
            appName={displayName}
          />
        ) : (
          <div className="aspect-[4/3] bg-muted flex items-center justify-center">
            <div className="text-center">
              <div className="h-10 w-10 mx-auto rounded-lg bg-border/50 flex items-center justify-center mb-2">
                <svg className="h-5 w-5 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-xs text-text-muted">Prototype pending</p>
            </div>
          </div>
        )}

        {/* Card content */}
        <div className="p-5">
          {/* Score badge + domain */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              {item.wellnessDomain && (
                <span className="text-[10px] font-mono uppercase tracking-wider text-text-muted">
                  {item.wellnessDomain}
                </span>
              )}
            </div>
            <span className={cn(
              'inline-flex items-center gap-1 text-xs font-mono font-medium rounded-full px-2 py-0.5',
              tierColors.bg, tierColors.text
            )}>
              {item.scores.composite}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-serif text-text-primary leading-snug mb-1.5 group-hover:text-brand-primary transition-colors line-clamp-2">
            {displayName}
          </h3>

          {/* Tagline */}
          <p className="text-sm text-text-secondary leading-relaxed line-clamp-2 mb-3">
            {item.tagline}
          </p>

          {/* Tags */}
          {item.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {item.tags.slice(0, 3).map((tag) => (
                <Pill key={tag}>{tag}</Pill>
              ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  )
}
