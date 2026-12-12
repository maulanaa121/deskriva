
import { useEffect, useState } from 'react'
import { UserCircle } from 'lucide-react'
import { supabase } from '../../lib/supabase'

function AdminNavbar({ title }) {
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
    <header className="h-[76px] bg-white border-b border-gray-100 px-5 md:px-8 flex items-center justify-between">

      <div>
        <h1 className="text-lg md:text-xl font-bold text-gray-800">
          {title}
        </h1>

        <p className="text-xs text-gray-400 mt-1">
          Admin Panel Deskriva
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#F2FAF6] flex items-center justify-center">
          <UserCircle size={23} className="text-[#25A783]" />
        </div>

        <div className="hidden sm:block">
          <p className="text-sm font-semibold text-gray-700">
            Administrator
          </p>

          <p className="text-xs text-gray-400">
            {email}
          </p>
        </div>
      </div>

    </header>
  )
}

export default AdminNavbar
