'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const supabase = createClient()
    const { error: authError } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=/admin` },
    })

    setLoading(false)
    if (authError) {
      setError(authError.message)
    } else {
      setSent(true)
    }
  }

  // Check for URL error param
  const isNotAuthorized = typeof window !== 'undefined'
    ? new URLSearchParams(window.location.search).get('error') === 'not_authorized'
    : false

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="h-10 w-10 rounded-xl bg-brand-primary flex items-center justify-center">
            <span className="text-white font-serif text-lg">M</span>
          </div>
        </div>

        <h1 className="text-2xl font-serif text-text-primary text-center mb-1">Admin Access</h1>
        <p className="text-sm text-text-secondary text-center mb-8">
          Enter your email to receive a magic link
        </p>

        {isNotAuthorized && (
          <div className="bg-red-50 border border-red-100 rounded-lg p-3 mb-4 text-sm text-red-700 text-center">
            This email is not authorised for admin access.
          </div>
        )}

        {sent ? (
          <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-5 text-center">
            <p className="text-sm font-medium text-emerald-800 mb-1">Check your inbox</p>
            <p className="text-sm text-emerald-700">
              We sent a magic link to <strong>{email}</strong>. Click it to sign in.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-1.5">
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-base text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary"
              />
            </div>

            {error && (
              <p className="text-sm text-red-600">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading || !email}
              className="w-full rounded-lg bg-brand-primary py-2.5 text-sm font-medium text-white hover:bg-brand-accent transition-colors disabled:opacity-50"
            >
              {loading ? 'Sending…' : 'Send magic link'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
