import { Link } from 'react-router-dom'
import { Logo } from '../components/Logo'

export function NotFound() {
  return (
    <div className="grid min-h-svh place-items-center bg-ink-50 px-6 text-center">
      <div>
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>
        <p className="text-6xl font-bold text-ink-900">404</p>
        <p className="mt-2 text-ink-500">We couldn't find that page.</p>
        <Link to="/" className="btn btn-primary mt-6">
          Back home
        </Link>
      </div>
    </div>
  )
}
