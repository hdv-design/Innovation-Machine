import type { AppPrototype } from '@/lib/types'
import { formatDate } from '@/lib/utils/dates'

interface PrototypeVersionHistoryProps {
  versions: AppPrototype[]
  currentVersion: number
}

export function PrototypeVersionHistory({
  versions,
  currentVersion,
}: PrototypeVersionHistoryProps) {
  if (versions.length <= 1) return null

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium uppercase tracking-wider text-text-muted">Version history</p>
      <ul className="space-y-1">
        {versions.map((v) => (
          <li
            key={v.id}
            className="flex items-center gap-3 text-sm py-2 px-3 rounded-lg bg-muted"
          >
            <span className="font-mono text-text-muted text-xs w-6 shrink-0">v{v.version}</span>
            <span
              className={
                v.version === currentVersion
                  ? 'text-brand-primary font-medium shrink-0'
                  : 'text-text-secondary shrink-0'
              }
            >
              {v.version === currentVersion ? 'Current' : 'Previous'}
            </span>
            {v.generationNotes && (
              <span className="text-text-muted truncate flex-1 text-xs">{v.generationNotes}</span>
            )}
            <span className="text-text-muted shrink-0 text-xs">
              {formatDate(v.createdAt.split('T')[0])}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
