
import { useEffect, useState } from 'react'
import { UserCircle, Menu } from 'lucide-react'
import { supabase } from '../../lib/supabase'

function AdminNavbar({ title, onMenuClick }) {
  const [email, setEmail] = useState('Admin')

  useEffect(() => {
    const getAdmin = async () => {
      const { data } = await supabase.auth.getUser()

      if (data?.user?.email) {
        setEmail(data.user.email)
      }
    }

    getAdmin()
  }, [])

  return (
    <header className="h-[76px] shrink-0 bg-white border-b border-gray-100 px-4 sm:px-5 md:px-8 flex items-center justify-between">

      {/* Bagian Kiri */}
      <div className="flex items-center gap-3">

        {/* Hamburger - Mobile */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Buka menu navigasi"
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl text-gray-600 hover:bg-gray-100 transition"
        >
          <Menu size={24} />
        </button>

        <div>
          <h1 className="text-lg md:text-xl font-bold text-gray-800">
            {title}
          </h1>

          <p className="text-xs text-gray-400 mt-1">
            Admin Panel Deskriva
          </p>
        </div>
      </div>

      {/* Bagian Kanan */}
      <div className="flex items-center gap-3">

        <div className="w-10 h-10 rounded-full bg-[#F2FAF6] flex items-center justify-center shrink-0">
          <UserCircle size={23} className="text-[#25A783]" />
        </div>

        <div className="hidden sm:block">
          <p className="text-sm font-semibold text-gray-700">
            Administrator
          </p>

          <p className="text-xs text-gray-400 max-w-[180px] truncate">
            {email}
          </p>
        </div>

      </div>
    </header>
  )
}

export default AdminNavbar
