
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

// Menghapus video dari Cloudinary dan Supabase
export async function hapusVideo(id) {
  // 1. Ambil data video berdasarkan ID
  const { data: video, error: getError } = await supabase
    .from('video_pembelajaran')
    .select('id, public_id')
    .eq('id', id)
    .single()

  if (getError) throw getError

  // 2. Hapus video dari Cloudinary
  if (video.public_id) {
    const { data, error } = await supabase.functions.invoke(
      'delete-cloudinary-video',
      {
        body: {
          public_id: video.public_id,
        },
      }
    )

    if (error) throw error

    if (!data?.success) {
      throw new Error(
        data?.error || 'Gagal menghapus video dari Cloudinary.'
      )
    }
  }

  // 3. Hapus data dari Supabase
  const { error: deleteError } = await supabase
    .from('video_pembelajaran')
    .delete()
    .eq('id', id)

  if (deleteError) throw deleteError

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
