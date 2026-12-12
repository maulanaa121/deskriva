
import { supabase } from '../lib/supabase'

// Login admin
export async function loginAdmin(email, password) {
  // Login menggunakan Supabase Auth
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    throw error
  }

  // Periksa apakah akun terdaftar sebagai admin
  const { data: admin, error: adminError } = await supabase
    .from('admins')
    .select('user_id')
    .eq('user_id', data.user.id)
    .maybeSingle()

  if (adminError || !admin) {
    await supabase.auth.signOut()
    throw new Error('Akun ini tidak memiliki akses admin.')
  }

  return data
}

// Logout admin
export async function logoutAdmin() {
  const { error } = await supabase.auth.signOut()

  if (error) {
    throw error
  }
}

// Mendapatkan sesi login
export async function getAdminSession() {
  const { data, error } = await supabase.auth.getSession()

  if (error) {
    throw error
  }

  return data.session
}
