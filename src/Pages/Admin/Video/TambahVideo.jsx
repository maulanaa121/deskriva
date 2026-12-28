
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Upload,
  Video,
  X,
  Film,
  CheckCircle,
  LoaderCircle,
} from 'lucide-react'
import { tambahVideo } from '../../../services/videoService'

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_VIDEO_PRESET

function TambahVideo() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)

  const [form, setForm] = useState({
    judul: '',
    deskripsi: '',
    kategori: '',
    aktif: true,
  })

  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [progress, setProgress] = useState(0)
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Membersihkan URL preview ketika komponen dilepas
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview)
    }
  }, [preview])

  // Mengubah input form
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  // Memilih file video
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

    // Batas awal 100 MB
    if (selectedFile.size > 100 * 1024 * 1024) {
      setError('Ukuran video maksimal 100 MB.')
      e.target.value = ''
      return
    }

    setFile(selectedFile)
    setPreview(URL.createObjectURL(selectedFile))
  }

  // Menghapus file yang dipilih
  const handleRemoveFile = () => {
    if (preview) URL.revokeObjectURL(preview)

    setFile(null)
    setPreview('')

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  // Format ukuran file
  const formatSize = (size) => {
    return (size / (1024 * 1024)).toFixed(2) + ' MB'
  }

  // Upload video ke Cloudinary dengan progress
  const uploadToCloudinary = (selectedFile) => {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest()

      const endpoint = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/video/upload`

      const formData = new FormData()
      formData.append('file', selectedFile)
      formData.append('upload_preset', UPLOAD_PRESET)

      xhr.open('POST', endpoint)

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const percent = Math.round(
            (event.loaded / event.total) * 100
          )

          setProgress(percent)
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
              response.error?.message || 'Gagal mengunggah video ke Cloudinary.'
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

  // Menyimpan video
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

    if (!file) {
      setError('Silakan pilih file video terlebih dahulu.')
      return
    }

    if (!CLOUD_NAME || !UPLOAD_PRESET) {
      setError('Konfigurasi Cloudinary belum ditemukan. Periksa file .env.')
      return
    }

    let uploadedVideo = null

    try {
      setUploading(true)
      setProgress(0)

      // 1. Upload ke Cloudinary
      uploadedVideo = await uploadToCloudinary(file)

      setUploading(false)
      setSaving(true)

      // 2. Membuat URL thumbnail video
      const thumbnailUrl = uploadedVideo.secure_url.replace(
  '/video/upload/',
  '/video/upload/so_0,f_jpg/'
).replace(/\.[^/.]+$/, '.jpg')

      // 3. Simpan metadata ke Supabase
      await tambahVideo({
        judul: form.judul.trim(),
        deskripsi: form.deskripsi.trim(),
        kategori: form.kategori,
        video_url: uploadedVideo.secure_url,
        public_id: uploadedVideo.public_id,
        thumbnail_url: thumbnailUrl,
        durasi: Math.round(uploadedVideo.duration || 0),
        aktif: form.aktif,
      })

      setSuccess('Video berhasil ditambahkan.')

      setTimeout(() => {
        navigate('/admin/video')
      }, 1200)

    } catch (err) {
      setError(
        uploadedVideo
          ? `Video sudah terunggah ke Cloudinary, tetapi penyimpanan ke database gagal: ${err.message}. Jangan upload ulang sebelum memeriksa aset tersebut di Cloudinary.`
          : err.message || 'Gagal menambahkan video.'
      )
    } finally {
      setUploading(false)
      setSaving(false)
    }
  }

  const isProcessing = uploading || saving

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => navigate('/admin/video')}
          className="p-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition"
        >
          <ArrowLeft size={20} className="text-gray-600" />
        </button>

        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Tambah Video
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Tambahkan video pembelajaran baru ke Deskriva.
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
        <div className="p-4 text-sm text-green-700 bg-green-50 border border-green-100 rounded-xl flex items-center gap-2">
          <CheckCircle size={18} />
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
              Masukkan informasi dasar video pembelajaran.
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
                placeholder="Contoh: Pengertian Teks Deskripsi"
                maxLength={255}
                disabled={isProcessing}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#25A783] transition disabled:bg-gray-50"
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
                placeholder="Tuliskan penjelasan singkat mengenai video..."
                disabled={isProcessing}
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

        {/* Upload Video */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-7">

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800">
              Upload Video
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Unggah file video pembelajaran ke Cloudinary.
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
                Klik untuk memilih video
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

              {/* Preview */}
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
                    title="Hapus video"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>

              {/* File info */}
              <div className="flex items-center gap-3 p-4 bg-[#F2FAF6] rounded-xl">
                <div className="w-11 h-11 bg-white rounded-lg flex items-center justify-center">
                  <Film size={22} className="text-[#25A783]" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-700 truncate">
                    {file.name}
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    {formatSize(file.size)}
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

          {/* Progress Upload */}
          {uploading && (
            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-gray-700">
                  Mengunggah video...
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
                Simpan Video
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  )
}

export default TambahVideo
