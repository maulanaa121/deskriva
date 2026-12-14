import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  FileText,
  LogOut,
  BookOpen,
  ClipboardList,
} from 'lucide-react'

import { logoutAdmin } from '../../services/authService'

function AdminSidebar() {
  const navigate = useNavigate()

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/admin/dashboard',
      icon: LayoutDashboard,
    },
    {
      name: 'Kelola Soal',
      path: '/admin/soal',
      icon: FileText,
    },
    {
      name: 'Riwayat Quiz',
      path: '/admin/quiz',
      icon: ClipboardList,
    },
  ]

  const handleLogout = async () => {
    try {
      await logoutAdmin()
      navigate('/admin/login', { replace: true })
    } catch (error) {
      console.error('Gagal logout:', error.message)
    }
  }

  return (
    <aside className="w-64 min-h-screen bg-[#15803D] text-white flex flex-col shrink-0">

      {/* Logo */}
      <div className="px-6 py-7 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
            <BookOpen size={23} className="text-[#15803D]" />
          </div>

          <div>
            <h1 className="text-xl font-bold">Deskriva</h1>
            <p className="text-xs text-green-100">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="px-4 py-6 flex-1">
        <p className="text-xs text-green-200 font-semibold uppercase tracking-wider px-3 mb-4">
          Menu Utama
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                    isActive
                      ? 'bg-white text-[#15803D] font-semibold shadow-sm'
                      : 'text-green-50 hover:bg-white/10'
                  }`
                }
              >
                <Icon size={20} />
                <span className="text-sm">{item.name}</span>
              </NavLink>
            )
          })}
        </nav>
      </div>

      {/* Logout */}
      <div className="p-4 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-green-50 hover:bg-red-500/20 hover:text-white transition"
        >
          <LogOut size={20} />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>

    </aside>
  )
}

export default AdminSidebar
