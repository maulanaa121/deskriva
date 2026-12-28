
import { supabase } from '../lib/supabase'

// Mengambil seluruh video untuk admin
export async function getSemuaVideo() {
  const { data, error } = await supabase
    .from('video_pembelajaran')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error

  return data
}

// Mengambil video berdasarkan ID
export async function getVideoById(id) {
  const { data, error } = await supabase
    .from('video_pembelajaran')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error

  return data
}

// Menambahkan data video
export async function tambahVideo(dataVideo) {
  const { data, error } = await supabase
    .from('video_pembelajaran')
    .insert([{
      judul: dataVideo.judul,
      deskripsi: dataVideo.deskripsi,
      kategori: dataVideo.kategori,
      video_url: dataVideo.video_url,
      public_id: dataVideo.public_id,
      thumbnail_url: dataVideo.thumbnail_url,
      durasi: dataVideo.durasi,
      aktif: dataVideo.aktif ?? true,
    }])
    .select()
    .single()

  if (error) throw error

  return data
}

// Memperbarui data video
export async function updateVideo(id, dataVideo) {
  const updateData = {
    judul: dataVideo.judul,
    deskripsi: dataVideo.deskripsi,
    kategori: dataVideo.kategori,
    aktif: dataVideo.aktif,
    updated_at: new Date().toISOString(),
  }

  // Perbarui informasi file jika ada video baru
  if (dataVideo.video_url) {
    updateData.video_url = dataVideo.video_url
    updateData.public_id = dataVideo.public_id
    updateData.thumbnail_url = dataVideo.thumbnail_url
    updateData.durasi = dataVideo.durasi
  }

  const { data, error } = await supabase
    .from('video_pembelajaran')
    .update(updateData)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error

  return data
}

// Menghapus data video dari Supabase
export async function hapusVideo(id) {
  const { error } = await supabase
    .from('video_pembelajaran')
    .delete()
    .eq('id', id)

  if (error) throw error

  return true
}

// Mengambil video aktif untuk halaman belajar
export async function getVideoAktif() {
  const { data, error } = await supabase
    .from('video_pembelajaran')
    .select('*')
    .eq('aktif', true)
    .order('created_at', { ascending: false })

  if (error) throw error

  return data
}
