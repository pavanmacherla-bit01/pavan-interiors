import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export const AdminGuard = ({ children }: { children: ReactNode }) => {
  const { configured, loading, session, isAdmin } = useAuth()

  if (!configured) {
    return (
      <div className="container-x section-pad">
        <div className="mx-auto max-w-2xl border border-gold/40 bg-white p-8">
          <h1 className="text-3xl text-ink">Supabase setup required</h1>
          <p className="mt-3 text-sm leading-7 text-ink/60">The admin dashboard cannot be enabled without authentication and database policies. Follow the setup guide in README.md, then sign in.</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return <div className="container-x section-pad text-sm text-ink/50">Verifying administrator session…</div>
  }

  if (!session) return <Navigate to="/admin/login" replace />
  if (!isAdmin) return <Navigate to="/admin/denied" replace />

  return <>{children}</>
}
