
import { useEffect } from 'react'
import { supabase } from './lib/supabase'

function TestSupabase() {
  useEffect(() => {
    const testConnection = async () => {
      const { data, error } = await supabase.rpc('ambil_soal')

      if (error) {
        console.error('Koneksi gagal:', error.message)
        return
      }

      console.log('Koneksi berhasil!')
      console.log('Data soal:', data)
    }

    testConnection()
  }, [])

  return (
    <div>
      Tes koneksi Supabase
    </div>
  )
}

export default TestSupabase
