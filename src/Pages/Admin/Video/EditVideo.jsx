
import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Upload,
  Film,
  X,
  CheckCircle,
  LoaderCircle,
  Video,
} from 'lucide-react'
import { supabase } from '../../../lib/supabase'
import {
  getVideoById,
  updateVideo,
} from '../../../services/videoService'

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_VIDEO_PRESET

function EditVideo() {
  const navigate = useNavigate()
  const { id } = useParams()
  const fileInputRef = useRef(null)

  const [form, setForm] = useState({
    judul: '',
    deskripsi: '',
    kategori: '',
    aktif: true,
  })

  const [videoLama, setVideoLama] = useState(null)
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Mengambil data video berdasarkan ID
  useEffect(() => {
    let isMounted = true

    const fetchVideo = async () => {
      try {
        setLoading(true)

        const data = await getVideoById(id)

        if (!isMounted) return

        setVideoLama(data)
        setForm({
          judul: data.judul || '',
          deskripsi: data.deskripsi || '',
          kategori: data.kategori || '',
          aktif: data.aktif ?? true,
        })
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Gagal mengambil data video.')
        }
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    fetchVideo()

    return () => {
      isMounted = false
    }
  }, [id])

  // Membersihkan URL preview
  useEffect(() => {
    if (!preview) return

    return () => URL.revokeObjectURL(preview)
  }, [preview])

  // Mengubah form
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  // Memilih video baru
  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0]

    if (!selectedFile) return

    setError('')
    setSuccess('')

    const allowedTypes = [
      'video/mp4',
      'video/quicktime',
      'video/webm',
    ]

    if (!allowedTypes.includes(selectedFile.type)) {
      setError('Format video harus MP4, MOV, atau WEBM.')
      e.target.value = ''
      return
    }

    if (selectedFile.size > 100 * 1024 * 1024) {
      setError('Ukuran video maksimal 100 MB.')
      e.target.value = ''
      return
    }

    setFile(selectedFile)
    setPreview(URL.createObjectURL(selectedFile))
  }

  // Membatalkan pilihan video baru
  const handleRemoveFile = () => {
    setFile(null)
    setPreview('')

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  // Upload video ke Cloudinary
  const uploadToCloudinary = (selectedFile) => {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest()

      const endpoint =
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/video/upload`

      const formData = new FormData()
      formData.append('file', selectedFile)
      formData.append('upload_preset', UPLOAD_PRESET)

      xhr.open('POST', endpoint)

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          setProgress(
            Math.round((event.loaded / event.total) * 100)
          )
        }
      }

      xhr.onload = () => {
        let response

        try {
          response = JSON.parse(xhr.responseText)
        } catch {
          reject(new Error('Respons Cloudinary tidak valid.'))
          return
        }

        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(response)
        } else {
          reject(
            new Error(
              response.error?.message ||
              'Gagal mengunggah video ke Cloudinary.'
            )
          )
        }
      }

      xhr.onerror = () => {
        reject(new Error('Terjadi kesalahan koneksi saat upload video.'))
      }

      xhr.onabort = () => {
        reject(new Error('Upload video dibatalkan.'))
      }

      xhr.send(formData)
    })
  }

  // Menghapus video dari Cloudinary melalui Edge Function
  const hapusVideoCloudinary = async (publicId) => {
    if (!publicId) return

    const { data, error } = await supabase.functions.invoke(
      'delete-cloudinary-video',
      {
        body: {
          public_id: publicId,
        },
      }
    )

    if (error) throw error

    if (!data?.success) {
      throw new Error(
        data?.error || 'Gagal menghapus video dari Cloudinary.'
      )
    }

    return data
  }

  // Menyimpan perubahan video
  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setSuccess('')

    if (!form.judul.trim()) {
      setError('Judul video wajib diisi.')
      return
    }

    if (!form.kategori) {
      setError('Silakan pilih kategori video.')
      return
    }

    if (!videoLama) {
      setError('Data video tidak ditemukan.')
      return
    }

    if (file && (!CLOUD_NAME || !UPLOAD_PRESET)) {
      setError('Konfigurasi Cloudinary belum ditemukan.')
      return
    }

    let uploadedVideo = null

    try {
      let dataUpdate = {
        judul: form.judul.trim(),
        deskripsi: form.deskripsi.trim(),
        kategori: form.kategori,
        aktif: form.aktif,
      }

      // Jika admin memilih video baru
      if (file) {
        setUploading(true)
        setProgress(0)

        uploadedVideo = await uploadToCloudinary(file)

        setUploading(false)
        setSaving(true)

        const thumbnailUrl =
          `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/so_0,f_jpg/${uploadedVideo.public_id}.jpg`

        dataUpdate = {
          ...dataUpdate,
          video_url: uploadedVideo.secure_url,
          public_id: uploadedVideo.public_id,
          thumbnail_url: thumbnailUrl,
          durasi: Math.round(uploadedVideo.duration || 0),
        }
      }

      // Simpan perubahan ke Supabase
      await updateVideo(id, dataUpdate)

      // Setelah database berhasil diperbarui,
      // baru hapus video lama dari Cloudinary.
      if (
        uploadedVideo &&
        videoLama.public_id &&
        videoLama.public_id !== uploadedVideo.public_id
      ) {
        try {
          await hapusVideoCloudinary(videoLama.public_id)

          setSuccess(
            'Video berhasil diperbarui. Video lama berhasil dihapus dari Cloudinary.'
          )
        } catch (deleteError) {
          console.error('Gagal menghapus video lama:', deleteError)

          setSuccess(
            'Video berhasil diperbarui, tetapi video lama belum berhasil dihapus dari Cloudinary. Silakan periksa Cloudinary.'
          )
        }
      } else {
        setSuccess('Video berhasil diperbarui.')
      }

      setTimeout(() => {
        navigate('/admin/video')
      }, 1800)

    } catch (err) {
      // Jika upload berhasil tetapi database gagal,
      // coba hapus file baru agar tidak menjadi aset yatim.
      if (uploadedVideo?.public_id) {
        try {
          await hapusVideoCloudinary(uploadedVideo.public_id)
        } catch (cleanupError) {
          console.error(
            'Gagal membersihkan video baru:',
            cleanupError
          )
        }
      }

      setError(err.message || 'Gagal memperbarui video.')
    } finally {
      setUploading(false)
      setSaving(false)
    }
  }

  const isProcessing = uploading || saving

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-gray-400">
        <LoaderCircle
          size={32}
          className="animate-spin text-[#25A783] mb-3"
        />
        <p className="text-sm">Memuat data video...</p>
      </div>
    )
  }

  if (!videoLama) {
    return (
      <div className="bg-white rounded-2xl p-8 text-center">
        <Video size={36} className="mx-auto text-gray-300 mb-3" />
        <p className="text-gray-600 font-medium">
          Video tidak ditemukan.
        </p>
        <button
          onClick={() => navigate('/admin/video')}
          className="mt-4 text-sm text-[#25A783] font-semibold"
        >
          Kembali ke Video Pembelajaran
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => navigate('/admin/video')}
          disabled={isProcessing}
          className="p-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition"
        >
          <ArrowLeft size={20} className="text-gray-600" />
        </button>

        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Edit Video
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Perbarui informasi video pembelajaran.
          </p>
        </div>
      </div>

      {/* Notifikasi */}
      {error && (
        <div className="p-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl">
          {error}
        </div>
      )}

      {success && (
        <div className="p-4 text-sm text-green-700 bg-green-50 border border-green-100 rounded-xl flex items-start gap-2">
          <CheckCircle size={18} className="shrink-0 mt-0.5" />
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Informasi Video */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-7">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800">
              Informasi Video
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Ubah informasi dasar video pembelajaran.
            </p>
          </div>

          <div className="space-y-5">

            {/* Judul */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Judul Video <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="judul"
                value={form.judul}
                onChange={handleChange}
                maxLength={255}
                disabled={isProcessing}
                placeholder="Masukkan judul video"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#25A783] disabled:bg-gray-50"
              />
            </div>

            {/* Kategori */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Kategori Video <span className="text-red-500">*</span>
              </label>
              <select
                name="kategori"
                value={form.kategori}
                onChange={handleChange}
                disabled={isProcessing}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#25A783] bg-white disabled:bg-gray-50"
              >
                <option value="">Pilih Kategori</option>
                <option value="Pengertian">Pengertian</option>
                <option value="Tujuan">Tujuan</option>
                <option value="Ciri-Ciri">Ciri-Ciri</option>
                <option value="Struktur">Struktur</option>
                <option value="Kaidah Kebahasaan">Kaidah Kebahasaan</option>
                <option value="Langkah-Langkah">Langkah-Langkah</option>
                <option value="Contoh">Contoh</option>
              </select>
            </div>

            {/* Deskripsi */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Deskripsi Video
              </label>
              <textarea
                name="deskripsi"
                value={form.deskripsi}
                onChange={handleChange}
                rows={4}
                disabled={isProcessing}
                placeholder="Tuliskan penjelasan singkat mengenai video..."
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#25A783] resize-none disabled:bg-gray-50"
              />
            </div>

            {/* Status */}
            <div className="flex items-center justify-between p-4 bg-[#F2FAF6] rounded-xl">
              <div>
                <p className="text-sm font-semibold text-gray-700">
                  Status Video
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Video dapat ditampilkan kepada siswa jika aktif.
                </p>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="aktif"
                  checked={form.aktif}
                  onChange={handleChange}
                  disabled={isProcessing}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-[#25A783] after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
              </label>
            </div>

          </div>
        </div>

        {/* Video saat ini */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-7">
          <div className="mb-5">
            <h3 className="text-lg font-semibold text-gray-800">
              Video Saat Ini
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Video yang sedang tersimpan di Cloudinary.
            </p>
          </div>

          <video
            key={videoLama.video_url}
            src={videoLama.video_url}
            controls
            poster={videoLama.thumbnail_url || undefined}
            className="w-full max-h-[400px] bg-black rounded-xl"
          />
        </div>

        {/* Ganti Video */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-7">
          <div className="mb-5">
            <h3 className="text-lg font-semibold text-gray-800">
              Ganti Video
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Kosongkan bagian ini jika tidak ingin mengganti file video.
            </p>
          </div>

          {!file ? (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isProcessing}
              className="w-full border-2 border-dashed border-gray-200 rounded-2xl p-8 sm:p-12 flex flex-col items-center justify-center hover:border-[#25A783] hover:bg-[#F2FAF6] transition disabled:opacity-50"
            >
              <div className="w-16 h-16 bg-[#F2FAF6] rounded-full flex items-center justify-center mb-4">
                <Upload size={28} className="text-[#25A783]" />
              </div>
              <p className="font-semibold text-gray-700">
                Klik untuk memilih video baru
              </p>
              <p className="text-sm text-gray-400 mt-2">
                Format MP4, MOV, atau WEBM
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Maksimal 100 MB
              </p>
            </button>
          ) : (
            <div className="space-y-4">
              <div className="relative bg-black rounded-xl overflow-hidden">
                <video
                  src={preview}
                  controls
                  className="w-full max-h-[400px] object-contain"
                />

                {!isProcessing && (
                  <button
                    type="button"
                    onClick={handleRemoveFile}
                    className="absolute top-3 right-3 p-2 bg-black/60 text-white rounded-lg hover:bg-red-500 transition"
                    title="Batalkan video baru"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3 p-4 bg-[#F2FAF6] rounded-xl">
                <div className="w-11 h-11 bg-white rounded-lg flex items-center justify-center">
                  <Film size={22} className="text-[#25A783]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-700 truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
              </div>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="video/mp4,video/quicktime,video/webm"
            onChange={handleFileChange}
            disabled={isProcessing}
            className="hidden"
          />

          {/* Progress */}
          {uploading && (
            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-gray-700">
                  Mengunggah video baru...
                </span>
                <span className="text-[#25A783] font-semibold">
                  {progress}%
                </span>
              </div>

              <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#25A783] rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Tombol */}
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate('/admin/video')}
            disabled={isProcessing}
            className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition disabled:opacity-50"
          >
            Batal
          </button>

          <button
            type="submit"
            disabled={isProcessing}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25A783] hover:bg-[#208D70] text-white text-sm font-semibold transition disabled:opacity-60"
          >
            {isProcessing ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                {uploading ? 'Mengunggah...' : 'Menyimpan...'}
              </>
            ) : (
              <>
                <Upload size={18} />
                Simpan Perubahan
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  )
}

export default EditVideo
