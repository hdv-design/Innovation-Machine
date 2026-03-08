import Link from 'next/link'
import { PageContainer } from './PageContainer'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 glass-header">
      <PageContainer>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="iridescent-dot shrink-0" />
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold text-text-primary">Minding Labs</span>
              <span className="text-[10px] text-text-muted tracking-wide">Research-to-App Engine</span>
            </div>
          </Link>

          <nav className="flex items-center gap-6">
            <Link
              href="/"
              className="text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              Feed
            </Link>
            <Link
              href="/admin"
              className="text-sm text-text-muted hover:text-text-secondary transition-colors"
            >
              Admin
            </Link>
          </nav>
        </div>
      </PageContainer>
    </header>
  )
}
