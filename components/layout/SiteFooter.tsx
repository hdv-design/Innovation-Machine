import Link from 'next/link'
import { PageContainer } from './PageContainer'

export function SiteFooter() {
  return (
    <footer className="mt-section border-t border-border py-10">
      <PageContainer>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-text-muted">
          <p>
            &copy; {new Date().getFullYear()} Minding Labs. Research-backed product intelligence.
          </p>
          <p className="text-xs">
            Not medical advice. Products are educational and behavior-support tools only.
          </p>
        </div>
      </PageContainer>
    </footer>
  )
}
