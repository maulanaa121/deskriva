
import { supabase } from '../lib/supabase'


// Mengambil statistik soal untuk dashboard admin
export async function getStatistikSoal() {
  const { data, error } = await supabase
    .from('soal')
    .select('id, aktif, kategori')

  if (error) {
    throw error
  }

  const totalSoal = data.length
  const soalAktif = data.filter((soal) => soal.aktif).length
  const soalNonaktif = totalSoal - soalAktif

  const totalKategori = new Set(
    data
      .map((soal) => soal.kategori)
      .filter(Boolean)
  ).size

  return {
    totalSoal,
    soalAktif,
    soalNonaktif,
    totalKategori,
  }
}

// Mengambil 5 soal terbaru
export async function getSoalTerbaru() {
  const { data, error } = await supabase
    .from('soal')
    .select('id, pertanyaan, kategori, tingkat, aktif, created_at')
    .order('created_at', { ascending: false })
    .limit(5)

  if (error) {
    throw error
  }

  return data
}
// Mengambil seluruh soal untuk halaman kelola soal
export async function getSemuaSoal() {
  const { data, error } = await supabase
    .from('soal')
    .select('id, pertanyaan, kategori, tingkat, aktif, created_at')
    .order('created_at', { ascending: false })

  if (error) {
    throw error
  }

  return data
}
// Menambahkan soal baru
export async function tambahSoal(dataSoal) {
  const { data, error } = await supabase
    .from('soal')
    .insert([
      {
        pertanyaan: dataSoal.pertanyaan,
        pilihan: dataSoal.pilihan,
        jawaban_benar: dataSoal.jawaban_benar,
        pembahasan: dataSoal.pembahasan,
        kategori: dataSoal.kategori,
        tingkat: dataSoal.tingkat,
        aktif: dataSoal.aktif,
      },
    ])
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}
// Mengambil satu soal berdasarkan ID
export async function getSoalById(id) {
  const { data, error } = await supabase
    .from('soal')
    .select(`
      id,
      pertanyaan,
      pilihan,
      jawaban_benar,
      pembahasan,
      kategori,
      tingkat,
      aktif
    `)
    .eq('id', id)
    .single()

  if (error) throw error

  return data
}

// Memperbarui soal
export async function updateSoal(id, dataSoal) {
  const { data, error } = await supabase
    .from('soal')
    .update({
      pertanyaan: dataSoal.pertanyaan,
      pilihan: dataSoal.pilihan,
      jawaban_benar: dataSoal.jawaban_benar,
      pembahasan: dataSoal.pembahasan,
      kategori: dataSoal.kategori,
      tingkat: dataSoal.tingkat,
      aktif: dataSoal.aktif,
    })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error

  return data
}

// Menghapus soal berdasarkan ID
export async function hapusSoal(id) {
  const { error } = await supabase
    .from('soal')
    .delete()
    .eq('id', id)

  if (error) {
    throw error
  }

  return true
}


// Mengambil soal aktif untuk Quiz
export async function getSoalQuiz() {
  const { data, error } = await supabase.rpc('ambil_soal')

  if (error) {
    console.error('Error Supabase:', error)
    throw error
  }

  const soalAcak = [...data].sort(() => Math.random() - 0.5)

  return soalAcak.slice(0, 10)
}

// Memeriksa jawaban siswa
export async function cekJawaban(soalId, jawaban) {
  const { data, error } = await supabase.rpc('cek_jawaban', {
    p_soal_id: soalId,
    p_jawaban: jawaban,
  })

  if (error) throw error

  return data
}


// ==========================================
// MEMULAI QUIZ
// ==========================================

export async function mulaiQuiz(namaPeserta, daftarSoal) {
  const { data, error } = await supabase.rpc('mulai_quiz', {
    p_nama_peserta: namaPeserta,
    p_daftar_soal: daftarSoal,
  })

  if (error) throw error

  return data
}


// ==========================================
// MEMERIKSA DAN MENYIMPAN JAWABAN
// ==========================================

export async function jawabQuiz(hasilQuizId, soalId, jawaban) {
  const { data, error } = await supabase.rpc('jawab_quiz', {
    p_hasil_quiz_id: hasilQuizId,
    p_soal_id: soalId,
    p_jawaban: jawaban,
  })

  if (error) throw error

  return data
}


// ==========================================
// MENYELESAIKAN QUIZ
// ==========================================

export async function selesaikanQuiz(hasilQuizId, waktuHabis = false) {
  const { data, error } = await supabase.rpc('selesaikan_quiz', {
    p_hasil_quiz_id: hasilQuizId,
    p_waktu_habis: waktuHabis,
  })

  if (error) throw error

  return data
}


/**
 * Mengambil seluruh riwayat pengerjaan Quiz untuk admin.
 */
export async function getRiwayatQuiz() {
  const { data, error } = await supabase
    .from('hasil_quiz')
    .select(`
      id,
      nama_peserta,
      total_soal,
      jumlah_benar,
      jumlah_salah,
      nilai,
      waktu_pengerjaan,
      status,
      mulai_pada,
      selesai_pada,
      created_at
    `)
    .order('created_at', { ascending: false })

  if (error) throw error

  return data
}

/**
 * Mengambil detail jawaban berdasarkan ID pengerjaan.
 */

export async function getDetailHasilQuiz(hasilQuizId) {
  const { data, error } = await supabase
    .from('detail_jawaban_quiz')
    .select(`
      id,
      soal_id,
      pertanyaan,
      jawaban_dipilih,
      jawaban_benar,
      benar,
      created_at,
      soal (
        pilihan
      )
    `)
    .eq('hasil_quiz_id', hasilQuizId)
    .order('created_at', { ascending: true })

  if (error) throw error

  return data
}
