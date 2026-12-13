
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Plus,
  Search,
  FileText,
  Pencil,
  Trash2,
  Eye,
} from 'lucide-react'
import {
  getSemuaSoal,
  hapusSoal
} from '../../../services/soalService'
function KelolaSoal() {
  const navigate = useNavigate()
  const [deletingId, setDeletingId] = useState(null)
  const [success, setSuccess] = useState('')
  const [soal, setSoal] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [filterKategori, setFilterKategori] = useState('Semua')
  const [filterTingkat, setFilterTingkat] = useState('Semua')
  const handleHapusSoal = async (id) => {
  const konfirmasi = window.confirm(
    'Apakah kamu yakin ingin menghapus soal ini? Data yang sudah dihapus tidak dapat dikembalikan.'
  )

  if (!konfirmasi) return

  try {
    setDeletingId(id)
    setError('')
    setSuccess('')

    await hapusSoal(id)

    setSoal((prev) => prev.filter((item) => item.id !== id))

    setSuccess('Soal berhasil dihapus.')
  } catch (err) {
    setError(err.message || 'Gagal menghapus soal.')
  } finally {
    setDeletingId(null)
  }
}

  const fetchSoal = async () => {
    try {
      setLoading(true)
      setError('')

      const data = await getSemuaSoal()
      setSoal(data)
    } catch (err) {
      setError(err.message || 'Gagal mengambil data soal.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSoal()
  }, [])

  // Mengambil kategori unik dari data soal
const daftarKategori = [
  ...new Set(soal.map((item) => item.kategori).filter(Boolean))
]

// Mengambil tingkat kesulitan unik dari data soal
const daftarTingkat = [
  ...new Set(soal.map((item) => item.tingkat).filter(Boolean))
]

  const filteredSoal = soal.filter((item) => {
  const cocokKategori =
    filterKategori === 'Semua' ||
    item.kategori === filterKategori

  const cocokTingkat =
    filterTingkat === 'Semua' ||
    item.tingkat === filterTingkat

  return cocokKategori && cocokTingkat
})

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Kelola Soal
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Tambah, lihat, edit, dan hapus soal pembelajaran.
          </p>
        </div>

        <button
          onClick={() => navigate('/admin/soal/tambah')}
          className="flex items-center justify-center gap-2 bg-[#25A783] hover:bg-[#208D70] text-white px-5 py-3 rounded-xl text-sm font-semibold transition"
        >
          <Plus size={18} />
          Tambah Soal
        </button>
      </div>
      {success && (
  <div className="p-4 text-sm text-green-700 bg-green-50 border border-green-100 rounded-xl">
    {success}
  </div>
)}
      {/* Tabel */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

        
{/* Filter */}
<div className="p-5 border-b border-gray-100">
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

    {/* Filter Kategori */}
    <div>
      <label className="block text-sm font-medium text-gray-600 mb-2">
        Kategori Soal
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

    {/* Filter Tingkat */}
    <div>
      <label className="block text-sm font-medium text-gray-600 mb-2">
        Tingkat Kesulitan
      </label>

      <select
        value={filterTingkat}
        onChange={(e) => setFilterTingkat(e.target.value)}
        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#25A783] bg-white"
      >
        <option value="Semua">Semua Tingkat</option>

        {daftarTingkat.map((tingkat) => (
          <option key={tingkat} value={tingkat}>
            {tingkat}
          </option>
        ))}
      </select>
    </div>

  </div>

  {/* Reset Filter */}
  {(filterKategori !== 'Semua' || filterTingkat !== 'Semua') && (
    <button
      onClick={() => {
        setFilterKategori('Semua')
        setFilterTingkat('Semua')
      }}
      className="mt-3 text-sm font-semibold text-[#25A783] hover:text-[#15803D]"
    >
      Reset Filter
    </button>
  )}
</div>


        {/* Error */}
        {error && (
          <div className="p-5 text-sm text-red-600 bg-red-50">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="p-12 text-center text-gray-400">
            Memuat data soal...
          </div>
        ) : filteredSoal.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-[#F2FAF6] rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText size={28} className="text-[#25A783]" />
            </div>

            <h3 className="font-semibold text-gray-700">
              {soal.length === 0
  ? 'Belum Ada Soal'
  : 'Soal Tidak Ditemukan'}
            </h3>

            <p className="text-sm text-gray-400 mt-2">
             {soal.length === 0
  ? 'Silakan tambahkan soal pertama.'
  : 'Tidak ada soal yang sesuai dengan filter yang dipilih.'}
            </p>

            {!search && (
              <button
                onClick={() => navigate('/admin/soal/tambah')}
                className="mt-5 text-sm font-semibold text-[#25A783]"
              >
                Tambahkan Soal
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="px-5 py-4">No.</th>
                  <th className="px-5 py-4">Pertanyaan</th>
                  <th className="px-5 py-4">Kategori</th>
                  <th className="px-5 py-4">Tingkat</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-center">Aksi</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredSoal.map((item, index) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">{index + 1}</td>

                    <td className="px-5 py-4 min-w-[250px] max-w-md">
                      <p className="line-clamp-2 text-gray-700">
                        {item.pertanyaan}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      {item.kategori || '-'}
                    </td>

                    <td className="px-5 py-4">
                      {item.tingkat || '-'}
                    </td>

                    <td className="px-5 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        item.aktif
                          ? 'bg-green-50 text-green-600'
                          : 'bg-gray-100 text-gray-500'
                      }`}>
                        {item.aktif ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          title="Lihat"
                          onClick={() => navigate(`/admin/soal/detail/${item.id}`)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          title="Edit"
                          onClick={() => navigate(`/admin/soal/edit/${item.id}`)}
                          className="p-2 text-[#25A783] hover:bg-green-50 rounded-lg"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          title="Hapus"
                          onClick={() => handleHapusSoal(item.id)}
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
      </div>
    </div>
  )
}

export default KelolaSoal
