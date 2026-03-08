'use client'

import Link from 'next/link'
import { motion, type Variants } from 'framer-motion'
import type { OpportunityWithPrototype } from '@/lib/queries/opportunities'
import { PrototypeThumbnail } from './PrototypeThumbnail'
import { getScoreTier, SCORE_TIER_COLORS } from '@/lib/utils/scores'
import { cn } from '@/lib/utils/cn'

interface PrototypeGalleryProps {
  items: OpportunityWithPrototype[]
}

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
}

const card: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
}

export function PrototypeGallery({ items }: PrototypeGalleryProps) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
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
      <article className="glass-card glass-inner-glow rounded-2xl transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_20px_60px_-15px_rgba(255,120,180,0.15),0_20px_60px_-15px_rgba(120,160,255,0.1)]">
        {/* Prototype preview */}
        <div className="relative">
          {item.prototype ? (
            <PrototypeThumbnail
              html={item.prototype.html}
              appName={displayName}
            />
          ) : (
            <div className="aspect-[4/3] bg-gradient-to-br from-white/[0.03] to-white/[0.01] flex items-center justify-center">
              <div className="text-center">
                <div className="h-10 w-10 mx-auto rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center mb-2">
                  <svg className="h-5 w-5 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-xs text-text-muted">Prototype pending</p>
              </div>
            </div>
          )}
        </div>

        {/* Card content */}
        <div className="relative z-10 p-5">
          {/* Score badge + domain */}
          <div className="flex items-center justify-between gap-2 mb-3">
            {item.wellnessDomain && (
              <span className="text-[10px] font-mono uppercase tracking-wider text-text-muted">
                {item.wellnessDomain}
              </span>
            )}
            <span className={cn(
              'inline-flex items-center gap-1 text-[11px] font-mono font-semibold rounded-full px-2.5 py-0.5',
              tierColors.bg, tierColors.text
            )}>
              {item.scores.composite}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-semibold text-text-primary leading-snug mb-1.5 group-hover:text-white transition-colors line-clamp-2">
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
                <span
                  key={tag}
                  className="glass-pill rounded-full px-2.5 py-0.5 text-[10px] text-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  )
}
