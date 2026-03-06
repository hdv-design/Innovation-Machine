import type { PersonaItem } from '@/lib/types'

interface UserPersonaProps {
  personas: PersonaItem[]
}

export function UserPersona({ personas }: UserPersonaProps) {
  return (
    <div className="space-y-4">
      {personas.map((persona, i) => (
        <div key={i} className="border border-border rounded-xl p-5 bg-surface">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-full bg-brand-light flex items-center justify-center text-brand-primary font-semibold">
              {persona.name[0]}
            </div>
            <div>
              <p className="font-medium text-text-primary">{persona.name}</p>
              <p className="text-sm text-text-secondary">{persona.role}{persona.ageRange ? `, ${persona.ageRange}` : ''}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-text-muted mb-1.5">Pain</p>
              <p className="text-sm text-text-secondary">{persona.pain}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-text-muted mb-1.5">Goal</p>
              <p className="text-sm text-text-secondary">{persona.goal}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
