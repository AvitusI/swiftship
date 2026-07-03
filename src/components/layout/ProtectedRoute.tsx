import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../lib/auth'
import { PageLoader } from '../ui/Spinner'

export function ProtectedRoute() {
  const { user, loading } = useAuth()
  if (loading)
    return (
      <div className="grid min-h-svh place-items-center">
        <PageLoader label="Signing you in" />
      </div>
    )
  if (!user) return <Navigate to="/login" replace />
  return <Outlet />
}
