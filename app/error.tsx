'use client'

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center max-w-sm">
        <h2 className="text-xl font-serif text-text-primary mb-2">Something went wrong</h2>
        <p className="text-sm text-text-secondary mb-4">An unexpected error occurred.</p>
        <button
          onClick={reset}
          className="text-sm text-brand-primary hover:underline"
        >
          Try again
        </button>
      </div>
    </div>
  )
}
