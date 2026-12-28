
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Plus,
  Search,
  Video,
  Pencil,
  Trash2,
  Eye,
  Play,
  RefreshCw,
} from 'lucide-react'
import {
  getSemuaVideo,
  hapusVideo,
} from '../../../services/videoService'

function VideoList() {
  const navigate = useNavigate()

  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState(null)

  const [search, setSearch] = useState('')
  const [filterKategori, setFilterKategori] = useState('Semua')
  const [filterStatus, setFilterStatus] = useState('Semua')

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Mengambil data video
  const fetchVideo = async () => {
    try {
      setLoading(true)
      setError('')

      const data = await getSemuaVideo()
      setVideos(data)
    } catch (err) {
      setError(err.message || 'Gagal mengambil data video.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchVideo()
  }, [])

  // Mengambil kategori unik
  const daftarKategori = [
    ...new Set(
      videos.map((item) => item.kategori).filter(Boolean)
    ),
  ]

  // Filter video
  const filteredVideo = videos.filter((item) => {
    const cocokSearch = item.judul
      ?.toLowerCase()
      .includes(search.toLowerCase())

    const cocokKategori =
      filterKategori === 'Semua' ||
      item.kategori === filterKategori

    const cocokStatus =
      filterStatus === 'Semua' ||
      (filterStatus === 'Aktif' && item.aktif) ||
      (filterStatus === 'Nonaktif' && !item.aktif)

    return cocokSearch && cocokKategori && cocokStatus
  })

 
// Menghapus video
const handleHapusVideo = async (id) => {
  const konfirmasi = window.confirm(
    'Apakah kamu yakin ingin menghapus video ini? File video juga akan dihapus dari Cloudinary.'
  )

  if (!konfirmasi) return

  try {
    setDeletingId(id)
    setError('')
    setSuccess('')

    await hapusVideo(id)

    setVideos((prev) =>
      prev.filter((item) => item.id !== id)
    )

    setSuccess('Video dan file Cloudinary berhasil dihapus.')
  } catch (err) {
    console.error('Gagal menghapus video:', err)
    setError(err.message || 'Gagal menghapus video.')
  } finally {
    setDeletingId(null)
  }
}

  // Format durasi video
  const formatDurasi = (detik) => {
    if (!detik) return '-'

    const menit = Math.floor(detik / 60)
    const sisaDetik = detik % 60

    return `${menit}:${String(sisaDetik).padStart(2, '0')}`
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Video Pembelajaran
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Tambah, lihat, edit, dan hapus video pembelajaran.
          </p>
        </div>

        <button
          onClick={() => navigate('/admin/video/tambah')}
          className="flex items-center justify-center gap-2 bg-[#25A783] hover:bg-[#208D70] text-white px-5 py-3 rounded-xl text-sm font-semibold transition"
        >
          <Plus size={18} />
          Tambah Video
        </button>
      </div>

      {/* Notifikasi */}
      {success && (
        <div className="p-4 text-sm text-green-700 bg-green-50 border border-green-100 rounded-xl">
          {success}
        </div>
      )}

      {error && (
        <div className="p-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl">
          {error}
        </div>
      )}

      {/* Tabel */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

        {/* Filter */}
        <div className="p-5 border-b border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {/* Pencarian */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Cari Video
              </label>

              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari judul video..."
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#25A783]"
                />
              </div>
            </div>

            {/* Filter Kategori */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Kategori Video
              </label>

              <select
                value={filterKategori}
                onChange={(e) => setFilterKategori(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#25A783] bg-white"
              >
                <option value="Semua">Semua Kategori</option>

                {daftarKategori.map((kategori) => (
                  <option key={kategori} value={kategori}>
                    {kategori}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter Status */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Status Video
              </label>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#25A783] bg-white"
              >
                <option value="Semua">Semua Status</option>
                <option value="Aktif">Aktif</option>
                <option value="Nonaktif">Nonaktif</option>
              </select>
            </div>

          </div>

          {/* Reset Filter */}
          {(search || filterKategori !== 'Semua' || filterStatus !== 'Semua') && (
            <button
              onClick={() => {
                setSearch('')
                setFilterKategori('Semua')
                setFilterStatus('Semua')
              }}
              className="mt-3 text-sm font-semibold text-[#25A783] hover:text-[#15803D]"
            >
              Reset Filter
            </button>
          )}
        </div>

        {/* Loading */}
        {loading ? (
          <div className="p-12 text-center text-gray-400">
            <RefreshCw
              size={24}
              className="animate-spin mx-auto mb-3 text-[#25A783]"
            />
            Memuat data video...
          </div>
        ) : filteredVideo.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-[#F2FAF6] rounded-full flex items-center justify-center mx-auto mb-4">
              <Video size={28} className="text-[#25A783]" />
            </div>

            <h3 className="font-semibold text-gray-700">
              {videos.length === 0
                ? 'Belum Ada Video'
                : 'Video Tidak Ditemukan'}
            </h3>

            <p className="text-sm text-gray-400 mt-2">
              {videos.length === 0
                ? 'Silakan tambahkan video pembelajaran pertama.'
                : 'Tidak ada video yang sesuai dengan pencarian atau filter.'}
            </p>

            {videos.length === 0 && (
              <button
                onClick={() => navigate('/admin/video/tambah')}
                className="mt-5 text-sm font-semibold text-[#25A783]"
              >
                Tambahkan Video
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="px-5 py-4">No.</th>
                  <th className="px-5 py-4">Video</th>
                  <th className="px-5 py-4">Kategori</th>
                  <th className="px-5 py-4">Durasi</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-center">Aksi</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredVideo.map((item, index) => (
                  <tr
                    key={item.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      {index + 1}
                    </td>

                    {/* Informasi Video */}
                    <td className="px-5 py-4 min-w-[280px]">
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 relative">
                          {item.thumbnail_url ? (
                            <img
                              src={item.thumbnail_url}
                              alt={item.judul}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Video
                                size={24}
                                className="text-gray-400"
                              />
                            </div>
                          )}

                          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                            <Play
                              size={20}
                              className="text-white fill-white"
                            />
                          </div>
                        </div>

                        <div className="min-w-0">
                          <p className="font-medium text-gray-700 line-clamp-2">
                            {item.judul}
                          </p>

                          <p className="text-xs text-gray-400 mt-1">
                            {item.deskripsi || 'Tidak ada deskripsi'}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      {item.kategori || '-'}
                    </td>

                    <td className="px-5 py-4">
                      {formatDurasi(item.durasi)}
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          item.aktif
                            ? 'bg-green-50 text-green-600'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {item.aktif ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </td>

                    {/* Aksi */}
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">

                        <button
                          title="Lihat Video"
                          onClick={() =>
                            window.open(
                              item.video_url,
                              '_blank',
                              'noopener,noreferrer'
                            )
                          }
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          title="Edit Video"
                          onClick={() =>
                            navigate(`/admin/video/edit/${item.id}`)
                          }
                          className="p-2 text-[#25A783] hover:bg-green-50 rounded-lg"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          title="Hapus Video"
                          onClick={() => handleHapusVideo(item.id)}
                          disabled={deletingId === item.id}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {deletingId === item.id ? (
                            <span className="text-xs">...</span>
                          ) : (
                            <Trash2 size={17} />
                          )}
                        </button>

                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer */}
        {!loading && videos.length > 0 && (
          <div className="px-5 py-4 border-t border-gray-100 text-sm text-gray-500">
            Menampilkan {filteredVideo.length} dari {videos.length} video
          </div>
        )}

      </div>
    </div>
  )
}

export default VideoList
