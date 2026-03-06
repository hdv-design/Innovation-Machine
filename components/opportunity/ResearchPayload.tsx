import type { ResearchPaper } from '@/lib/types'
import { Label } from '@/components/ui/Label'
import { Badge } from '@/components/ui/Badge'
import { formatDate } from '@/lib/utils/dates'

interface ResearchPayloadProps {
  paper: ResearchPaper
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="py-4 border-b border-border last:border-0">
      <Label as="p" className="mb-1.5">{label}</Label>
      <p className="text-base text-text-secondary leading-relaxed">{value}</p>
    </div>
  )
}

export function ResearchPayload({ paper }: ResearchPayloadProps) {
  return (
    <section>
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h3 className="text-xl font-serif text-text-primary mb-1">{paper.title}</h3>
          <p className="text-sm text-text-secondary">
            {paper.authors.slice(0, 3).join(', ')}
            {paper.authors.length > 3 && ` +${paper.authors.length - 3} more`}
            {' · '}
            {formatDate(paper.publishedDate)}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Badge variant="brand">{paper.source.toUpperCase()}</Badge>
          {paper.categories.slice(0, 2).map((cat) => (
            <Badge key={cat} variant="muted">{cat}</Badge>
          ))}
        </div>
      </div>

      <a
        href={paper.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm text-brand-primary hover:underline mb-6"
      >
        View source paper
        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>

      <div className="bg-muted rounded-xl p-1">
        <Field label="Research Question" value={paper.researchQuestion} />
        <Field label="Method" value={paper.researchMethod} />
        <Field label="Sample" value={paper.researchSample} />
        <Field label="Core Finding" value={paper.researchFinding} />
        <Field label="Limitations" value={paper.researchLimitations} />
      </div>
    </section>
  )
}
