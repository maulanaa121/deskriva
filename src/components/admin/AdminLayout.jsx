
import { useLocation, Outlet } from 'react-router-dom'
import AdminSidebar from './AdminSidebar'
import AdminNavbar from './AdminNavbar'

function AdminLayout() {
  const location = useLocation()

  const getPageTitle = () => {
    if (location.pathname === '/admin/dashboard') {
      return 'Dashboard'
    }

    if (location.pathname === '/admin/soal') {
      return 'Kelola Soal'
    }

    if (location.pathname === '/admin/soal/tambah') {
      return 'Tambah Soal'
    }

    if (location.pathname.startsWith('/admin/soal/edit/')) {
      return 'Edit Soal'
    }

    return 'Admin Panel'
  }

  return (
    <div className="min-h-screen bg-[#F7FAF8] flex">

      <AdminSidebar />

      <div className="flex-1 min-w-0 flex flex-col">
        <AdminNavbar title={getPageTitle()} />

        <main className="flex-1 p-5 md:p-8">
          <Outlet />
        </main>
      </div>

    </div>
  )
}

export default AdminLayout
