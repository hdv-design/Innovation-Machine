import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { PageContainer } from '@/components/layout/PageContainer'

const NAV_ITEMS = [
  { href: '/admin', label: 'Overview', exact: true },
  { href: '/admin/runs', label: 'Run Logs' },
  { href: '/admin/keywords', label: 'Keywords' },
  { href: '/admin/weights', label: 'Scoring Weights' },
]

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  return (
    <div className="min-h-screen bg-background">
      {/* Admin header */}
      <header className="border-b border-border bg-surface">
        <PageContainer>
          <div className="flex h-14 items-center justify-between">
            <div className="flex items-center gap-6">
              <Link href="/" className="text-sm font-medium text-text-secondary hover:text-text-primary">
                ← Public Site
              </Link>
              <span className="text-border">|</span>
              <span className="text-sm font-semibold text-text-primary">Admin</span>
            </div>
            <span className="text-xs text-text-muted">{user.email}</span>
          </div>
        </PageContainer>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-52 shrink-0 border-r border-border min-h-[calc(100vh-56px)] pt-6 px-3">
          <nav className="space-y-0.5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center rounded-lg px-3 py-2 text-sm text-text-secondary hover:bg-muted hover:text-text-primary transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
