
import { Navigate, Outlet } from 'react-router-dom'
import { useAdmin } from '../../hooks/useAdmin'

function AdminRoute() {
  const { isAdmin, loading } = useAdmin()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Memeriksa akses admin...
      </div>
    )
  }

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />
  }

  return <Outlet />
}

export default AdminRoute
