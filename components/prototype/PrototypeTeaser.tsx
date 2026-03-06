import Link from 'next/link'

interface PrototypeTeaserProps {
  opportunityId: string
  hasPrototype: boolean
  appName?: string
}

export function PrototypeTeaser({ opportunityId, hasPrototype, appName }: PrototypeTeaserProps) {
  return (
    <section>
      <div className="bg-brand-light border border-brand-primary/20 rounded-xl p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-brand-primary mb-1">
              Interactive Prototype
            </p>
            <h2 className="text-xl font-serif text-text-primary mb-1">
              {hasPrototype
                ? `Try it: ${appName ?? 'App Prototype'}`
                : 'Clickable Prototype'}
            </h2>
            <p className="text-sm text-text-secondary">
              {hasPrototype
                ? 'Explore a working prototype with phone and full-width views.'
                : 'No prototype generated yet. Visit the prototype page to generate one.'}
            </p>
          </div>
          <Link
            href={`/prototype/${opportunityId}`}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-brand-primary px-4 py-2 text-sm font-medium text-white hover:bg-brand-accent transition-colors"
          >
            {hasPrototype ? 'View prototype' : 'Go to prototype'}
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
