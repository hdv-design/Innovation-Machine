'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils/cn'

interface RefinePrototypePanelProps {
  prototypeId: string
  currentVersion: number
}

export function RefinePrototypePanel({ prototypeId, currentVersion }: RefinePrototypePanelProps) {
  const [open, setOpen] = useState(false)
  const [instructions, setInstructions] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  async function handleRefine() {
    if (!instructions.trim()) return
    setLoading(true)
    setError(null)

    try {
      const res = await fetch(`/api/prototype/refine/${prototypeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ instructions }),
      })

      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        setError((body as { error?: string }).error ?? 'Refinement failed')
        return
      }

      setInstructions('')
      setOpen(false)
      router.refresh()
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 bg-surface hover:bg-muted transition-colors text-left"
      >
        <div>
          <p className="text-sm font-medium text-text-primary">Refine this prototype</p>
          <p className="text-xs text-text-muted mt-0.5">Current version: v{currentVersion}</p>
        </div>
        <svg
          className={cn('h-4 w-4 text-text-muted transition-transform', open && 'rotate-180')}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="px-5 py-4 border-t border-border bg-muted space-y-3">
          <label className="block text-sm font-medium text-text-secondary">
            Describe what to change
          </label>
          <textarea
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            rows={4}
            placeholder="e.g. Change the colour scheme to calm greens and off-whites. Add a weekly progress chart to the home screen. Make the onboarding screen feel more premium."
            className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary resize-none"
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex items-center gap-3">
            <Button
              onClick={handleRefine}
              disabled={loading || !instructions.trim()}
              size="sm"
            >
              {loading ? 'Refining… (20–40s)' : 'Apply refinement'}
            </Button>
            <button
              onClick={() => { setOpen(false); setError(null) }}
              className="text-sm text-text-muted hover:text-text-secondary transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
