import type { ChecklistItem } from '@/lib/types'
import { cn } from '@/lib/utils/cn'

interface MVPChecklistProps {
  items: ChecklistItem[]
}

export function MVPChecklist({ items }: MVPChecklistProps) {
  const doneCount = items.filter((i) => i.done).length

  return (
    <div>
      <p className="text-sm text-text-muted mb-4">
        {doneCount}/{items.length} completed
      </p>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className={cn('flex items-start gap-3 p-3 rounded-lg', item.done ? 'bg-emerald-50' : 'bg-muted')}>
            <div className={cn(
              'mt-0.5 h-4 w-4 rounded shrink-0 border flex items-center justify-center',
              item.done ? 'bg-emerald-600 border-emerald-600' : 'border-border bg-surface'
            )}>
              {item.done && (
                <svg className="h-2.5 w-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            <p className={cn('text-sm', item.done ? 'text-emerald-800 line-through' : 'text-text-secondary')}>
              {item.item}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
