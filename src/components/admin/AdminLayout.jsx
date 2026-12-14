import { useLocation, Outlet } from 'react-router-dom'
import { useState } from 'react'

import AdminSidebar from './AdminSidebar'
import AdminNavbar from './AdminNavbar'

function AdminLayout() {
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const getPageTitle = () => {
    const path = location.pathname

    if (path === '/admin/dashboard') return 'Dashboard'
    if (path === '/admin/soal') return 'Kelola Soal'
    if (path === '/admin/soal/tambah') return 'Tambah Soal'
    if (path.startsWith('/admin/soal/edit/')) return 'Edit Soal'
    if (path.startsWith('/admin/soal/detail/')) return 'Detail Soal'
    if (path === '/admin/quiz') return 'Riwayat Quiz'

    return 'Admin Panel'
  }

  return (
    <div className="min-h-screen bg-[#F7FAF8] flex">

      <AdminSidebar
        isMobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">

        <AdminNavbar
          title={getPageTitle()}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-5 md:p-8">
          <Outlet />
        </main>

      </div>
    </div>
  )
}

export default AdminLayout
