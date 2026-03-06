import Link from 'next/link'

interface BlueprintTeaserProps {
  opportunityId: string
  hasBlueprint: boolean
  appName?: string
}

export function BlueprintTeaser({ opportunityId, hasBlueprint, appName }: BlueprintTeaserProps) {
  return (
    <section>
      <div className="bg-brand-light border border-brand-primary/20 rounded-xl p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-brand-primary mb-1">
              App Blueprint
            </p>
            <h2 className="text-xl font-serif text-text-primary mb-1">
              {hasBlueprint ? `Blueprint: ${appName ?? 'Unnamed App'}` : 'Blueprint Ready'}
            </h2>
            <p className="text-sm text-text-secondary">
              {hasBlueprint
                ? 'Full product blueprint — features, personas, tech stack, MVP checklist, go-to-market strategy.'
                : 'A product blueprint is being generated for this opportunity.'}
            </p>
          </div>
          {hasBlueprint && (
            <Link
              href={`/app-blueprint/${opportunityId}`}
              className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-brand-primary px-4 py-2 text-sm font-medium text-white hover:bg-brand-accent transition-colors"
            >
              View Blueprint
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
