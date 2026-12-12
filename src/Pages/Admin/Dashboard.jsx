
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  FileText,
  CheckCircle,
  EyeOff,
  Layers,
  Plus,
  ArrowRight,
  Clock,
} from 'lucide-react'

import {
  getStatistikSoal,
  getSoalTerbaru,
} from '../../services/soalService'

function Dashboard() {
  const navigate = useNavigate()

  const [statistik, setStatistik] = useState({
    totalSoal: 0,
    soalAktif: 0,
    soalNonaktif: 0,
    totalKategori: 0,
  })

  const [soalTerbaru, setSoalTerbaru] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true)
        setError('')

        const [dataStatistik, dataTerbaru] = await Promise.all([
          getStatistikSoal(),
          getSoalTerbaru(),
        ])

        setStatistik(dataStatistik)
        setSoalTerbaru(dataTerbaru)
      } catch (err) {
        setError(err.message || 'Gagal mengambil data dashboard.')
      } finally {
        setLoading(false)
      }
    }

    fetchDashboard()
  }, [])

  const cards = [
    {
      title: 'Total Soal',
      value: statistik.totalSoal,
      description: 'Seluruh soal tersimpan',
      icon: FileText,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      title: 'Soal Aktif',
      value: statistik.soalAktif,
      description: 'Soal tersedia untuk quiz',
      icon: CheckCircle,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    {
      title: 'Soal Nonaktif',
      value: statistik.soalNonaktif,
      description: 'Soal tidak ditampilkan',
      icon: EyeOff,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
    },
    {
      title: 'Kategori Soal',
      value: statistik.totalKategori,
      description: 'Kategori yang digunakan',
      icon: Layers,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
  ]

  return (
    <div className="space-y-8">

      {/* Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Dashboard Admin
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Ringkasan pengelolaan soal pembelajaran Deskriva.
          </p>
        </div>

        <button
          onClick={() => navigate('/admin/soal/tambah')}
          className="inline-flex items-center justify-center gap-2 bg-[#25A783] hover:bg-[#208D70] text-white px-5 py-3 rounded-xl text-sm font-semibold transition"
        >
          <Plus size={18} />
          Tambah Soal
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl text-sm">
          {error}
        </div>
      )}

      {/* Statistik */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {cards.map((card) => {
          const Icon = card.icon

          return (
            <div
              key={card.title}
              className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    {card.title}
                  </p>

                  <h3 className="text-3xl font-bold text-gray-800 mt-3">
                    {loading ? '...' : card.value}
                  </h3>
                </div>

                <div className={`${card.bg} ${card.color} p-3 rounded-xl`}>
                  <Icon size={24} />
                </div>
              </div>

              <p className="text-xs text-gray-400 mt-4">
                {card.description}
              </p>
            </div>
          )
        })}
      </div>

      {/* Soal Terbaru */}
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">

        <div className="p-5 md:p-6 flex items-center justify-between border-b border-gray-100">
          <div>
            <h3 className="text-lg font-bold text-gray-800">
              Soal Terbaru
            </h3>

            <p className="text-sm text-gray-400 mt-1">
              Lima soal yang terakhir ditambahkan.
            </p>
          </div>

          <button
            onClick={() => navigate('/admin/soal')}
            className="flex items-center gap-2 text-sm text-[#25A783] font-semibold hover:text-[#15803D]"
          >
            Lihat Semua
            <ArrowRight size={17} />
          </button>
        </div>

        {loading ? (
          <div className="p-10 text-center text-gray-400">
            Memuat data soal...
          </div>
        ) : error ? (
          <div className="p-10 text-center text-gray-400">
            Data soal belum dapat ditampilkan.
          </div>
        ) : soalTerbaru.length === 0 ? (
          <div className="p-10 text-center">
            <div className="w-14 h-14 rounded-full bg-[#F2FAF6] flex items-center justify-center mx-auto mb-4">
              <FileText size={25} className="text-[#25A783]" />
            </div>

            <h4 className="font-semibold text-gray-700">
              Belum Ada Soal
            </h4>

            <p className="text-sm text-gray-400 mt-2">
              Silakan tambahkan soal pertama untuk quiz Deskriva.
            </p>

            <button
              onClick={() => navigate('/admin/soal/tambah')}
              className="mt-5 text-sm font-semibold text-[#25A783] hover:underline"
            >
              Tambahkan Soal Sekarang
            </button>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {soalTerbaru.map((soal) => (
              <div
                key={soal.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-800 line-clamp-2">
                    {soal.pertanyaan}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-gray-400">
                    <span>{soal.kategori || 'Tanpa kategori'}</span>
                    <span>{soal.tingkat || 'Belum ditentukan'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`text-xs px-3 py-1.5 rounded-full font-medium ${
                      soal.aktif
                        ? 'bg-green-50 text-green-600'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {soal.aktif ? 'Aktif' : 'Nonaktif'}
                  </span>

                  <Clock size={15} className="text-gray-300" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  )
}

export default Dashboard
