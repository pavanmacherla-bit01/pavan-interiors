import { Link } from 'react-router-dom'
import { ShieldX } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function AdminDenied() {
  const { signOut } = useAuth()
  return (
    <div className="container-x section-pad">
      <div className="mx-auto max-w-xl border border-red-200 bg-white p-8 text-center">
        <ShieldX size={30} className="mx-auto text-red-600" strokeWidth={1.4} />
        <h1 className="mt-5 text-3xl text-ink">Access denied</h1>
        <p className="mt-3 text-sm leading-7 text-ink/60">Your account is signed in but does not have administrator permission.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => void signOut()} className="btn btn-dark">Sign Out</button>
          <Link to="/" className="btn btn-outline">Back to Website</Link>
        </div>
      </div>
    </div>
  )
}
