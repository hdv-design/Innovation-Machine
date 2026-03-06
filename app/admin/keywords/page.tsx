import { createClient } from '@/lib/supabase/server'

export const metadata = { title: 'Keywords' }

export default async function KeywordsPage() {
  const supabase = await createClient()
  const { data } = await supabase.from('admin_settings').select('search_keywords').single()
  const keywords: string[] = data?.search_keywords ?? []

  return (
    <div>
      <h1 className="text-2xl font-serif text-text-primary mb-2">Search Keywords</h1>
      <p className="text-sm text-text-secondary mb-6">
        These keywords are used by the n8n workflow to search arXiv and PubMed for relevant research papers.
      </p>

      <div className="bg-surface border border-border rounded-xl p-5 mb-4">
        <div className="flex flex-wrap gap-2">
          {keywords.map((kw) => (
            <span key={kw} className="inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-sm text-text-secondary">
              {kw}
            </span>
          ))}
        </div>
      </div>

      <p className="text-xs text-text-muted">
        To update keywords, modify the <code className="bg-muted px-1 rounded">admin_settings</code> table directly in Supabase, or extend this page with a form. Keyword changes take effect on the next n8n run.
      </p>
    </div>
  )
}
