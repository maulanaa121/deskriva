import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  FileText,
  LogOut,
  BookOpen,
  ClipboardList,
  X,
  Video
} from 'lucide-react'

import { logoutAdmin } from '../../services/authService'

function AdminSidebar({ isMobileOpen, onClose }) {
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
    {
      name: 'Video Pembelajaran',
      path: '/admin/video',
      icon: Video,
    }
  ]

  const handleLogout = async () => {
    try {
      await logoutAdmin()
      onClose?.()
      navigate('/admin/login', { replace: true })
    } catch (error) {
      console.error('Gagal logout:', error.message)
    }
  }

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="px-6 py-7 border-b border-white/10">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0">
              <BookOpen size={23} className="text-[#15803D]" />
            </div>

            <div>
              <h1 className="text-xl font-bold">Deskriva</h1>
              <p className="text-xs text-green-100">Admin Panel</p>
            </div>
          </div>

          {/* Tombol tutup mobile */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu navigasi"
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-white hover:bg-white/10 transition"
          >
            <X size={22} />
          </button>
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
                onClick={onClose}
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
    </>
  )

  return (
    <>
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex w-64 min-h-screen bg-[#15803D] text-white flex-col shrink-0">
        {sidebarContent}
      </aside>

      {/* Sidebar Mobile */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">

          {/* Overlay */}
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={onClose}
            className="absolute inset-0 bg-black/50"
          />

          {/* Drawer */}
          <aside className="absolute left-0 top-0 bottom-0 w-[280px] max-w-[85vw] bg-[#15803D] text-white flex flex-col shadow-2xl animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </aside>

        </div>
      )}
    </>
  )
}

export default AdminSidebar
