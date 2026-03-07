'use client'

import { motion, type Variants } from 'framer-motion'
import type { Opportunity } from '@/lib/types'
import { OpportunityCard } from './OpportunityCard'

interface FeedGridProps {
  opportunities: Opportunity[]
}

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
}

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
}

export function FeedGrid({ opportunities }: FeedGridProps) {
  if (opportunities.length === 0) return null

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      {opportunities.map((opp) => (
        <motion.div key={opp.id} variants={item}>
          <OpportunityCard opportunity={opp} />
        </motion.div>
      ))}
    </motion.div>
  )
}
