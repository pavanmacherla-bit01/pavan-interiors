import { useSEO } from '../lib/seo'
import { Link } from 'react-router-dom'

export default function NotFound() {
  useSEO('Page Not Found', 'The page you are looking for could not be found.')
  return (
    <div className="container-x section-pad text-center">
      <p className="font-display text-8xl text-gold">404</p>
      <h1 className="mt-4 text-4xl text-ink">This space doesn&apos;t exist.</h1>
      <p className="mt-3 text-sm text-ink/55">The page may have moved or the link may be incorrect.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn btn-dark">Back to Home</Link>
        <Link to="/designs" className="btn btn-outline">Explore Designs</Link>
      </div>
    </div>
  )
}
