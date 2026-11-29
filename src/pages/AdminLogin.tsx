import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { AlertCircle, ArrowLeft, LockKeyhole, ShieldCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { supabaseSetupMessage } from '../lib/supabase'
import { useSEO } from '../lib/seo'

export default function AdminLogin() {
  useSEO('Admin Sign In', 'Secure administrator sign in for PAVAN INTERIORS.')
  const { signIn, isAdmin, loading, configured, session } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!loading && session && isAdmin) navigate('/admin', { replace: true })
  }, [loading, session, isAdmin, navigate])

  if (loading) {
    return <div className="container-x section-pad text-sm text-ink/50">Checking session…</div>
  }

  if (!configured) {
    return (
      <div className="container-x section-pad">
        <div className="mx-auto max-w-2xl border border-gold/40 bg-white p-8 md:p-12">
          <LockKeyhole size={28} className="text-gold" strokeWidth={1.4} />
          <h1 className="mt-5 text-4xl text-ink">Admin access unavailable</h1>
          <p className="mt-4 text-sm leading-7 text-ink/65">{supabaseSetupMessage}</p>
          <p className="mt-4 text-sm leading-7 text-ink/65">No local or client-side administrator bypass exists. After configuration, create an auth user and add their user ID to the <code className="bg-cream px-1">admins</code> table using the supplied SQL.</p>
          <Link to="/" className="btn btn-dark mt-7"><ArrowLeft size={15} /> Back to website</Link>
        </div>
      </div>
    )
  }

  if (session && !isAdmin) {
    return <Navigate to="/admin/denied" replace />
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await signIn(email.trim(), password)
      navigate('/admin', { replace: true })
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to sign in.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-[80vh] bg-ink py-16 text-white md:py-24">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_420px] lg:items-center">
        <div>
          <span className="eyebrow !text-gold">Protected area</span>
          <h1 className="display-title mt-5 text-white">Studio admin.</h1>
          <p className="mt-5 max-w-xl text-sm leading-8 text-white/60">
            Manage bookings, enquiries, projects, pricing, reviews and site content. Access is controlled by Supabase authentication and server-side row level security policies.
          </p>
          <div className="mt-8 space-y-3 text-xs text-white/55">
            {['Real email and password authentication', 'Server-side admin authorisation via RLS', 'No service-role key in the browser'].map((item) => (
              <p key={item} className="flex gap-2"><ShieldCheck size={14} className="text-gold" /> {item}</p>
            ))}
          </div>
        </div>
        <form onSubmit={handleSubmit} className="border border-white/15 bg-white p-7 text-ink md:p-9">
          <h2 className="text-3xl">Sign in</h2>
          <p className="mt-2 text-xs text-ink/55">Use the administrator account created in Supabase Auth.</p>
          {error && (
            <div className="mt-5 flex items-start gap-2 border border-red-200 bg-red-50 p-3 text-xs text-red-700">
              <AlertCircle size={15} className="shrink-0" /> {error}
            </div>
          )}
          <div className="mt-6 space-y-4">
            <label className="block">
              <span className="field-label">Email address</span>
              <input className="field" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@example.com" autoComplete="username" required />
            </label>
            <label className="block">
              <span className="field-label">Password</span>
              <input className="field" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" autoComplete="current-password" required />
            </label>
          </div>
          <button type="submit" className="btn btn-gold mt-7 w-full" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign In to Dashboard'}
          </button>
          <Link to="/" className="mt-5 block text-center text-[11px] text-ink/45 underline underline-offset-4">Return to website</Link>
        </form>
      </div>
    </div>
  )
}
