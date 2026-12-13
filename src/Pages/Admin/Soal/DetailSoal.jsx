
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, CheckCircle, EyeOff } from 'lucide-react'
import { getSoalById } from '../../../services/soalService'

function DetailSoal() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [soal, setSoal] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchSoal = async () => {
      try {
        setLoading(true)
        const data = await getSoalById(id)
        setSoal(data)
      } catch (err) {
        setError(err.message || 'Gagal mengambil detail soal.')
      } finally {
        setLoading(false)
      }
    }

    if (id) fetchSoal()
  }, [id])

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-12 text-center text-gray-500">
        Memuat detail soal...
      </div>
    )
  }

  if (error || !soal) {
    return (
      <div className="bg-white rounded-2xl p-6">
        <p className="text-red-600 mb-4">
          {error || 'Soal tidak ditemukan.'}
        </p>
        <button
          onClick={() => navigate('/admin/soal')}
          className="text-[#25A783] font-semibold text-sm"
        >
          Kembali ke Kelola Soal
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <button
          onClick={() => navigate('/admin/soal')}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#25A783] mb-3"
        >
          <ArrowLeft size={17} />
          Kembali ke Kelola Soal
        </button>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Detail Soal
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Informasi lengkap soal pembelajaran Deskriva.
            </p>
          </div>

          <button
            onClick={() => navigate(`/admin/soal/edit/${id}`)}
            className="px-5 py-3 rounded-xl bg-[#25A783] hover:bg-[#208D70] text-white text-sm font-semibold"
          >
            Edit Soal
          </button>
        </div>
      </div>

      {/* Pertanyaan */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">
          Pertanyaan
        </h3>

        <p className="text-gray-700 leading-relaxed">
          {soal.pertanyaan}
        </p>
      </div>

      {/* Pilihan Jawaban */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-5">
          Pilihan Jawaban
        </h3>

        <div className="space-y-3">
          {Object.entries(soal.pilihan || {}).map(([huruf, isi]) => {
            const benar = huruf === soal.jawaban_benar

            return (
              <div
                key={huruf}
                className={`flex items-center gap-4 p-4 rounded-xl border ${
                  benar
                    ? 'bg-green-50 border-green-200'
                    : 'bg-gray-50 border-gray-100'
                }`}
              >
                <span className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold ${
                  benar
                    ? 'bg-green-600 text-white'
                    : 'bg-white text-gray-600 border border-gray-200'
                }`}>
                  {huruf}
                </span>

                <p className="flex-1 text-sm text-gray-700">
                  {isi}
                </p>

                {benar && (
                  <span className="flex items-center gap-1 text-xs font-semibold text-green-600">
                    <CheckCircle size={16} />
                    Jawaban benar
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Pembahasan */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-3">
          Pembahasan
        </h3>

        <p className="text-sm text-gray-600 leading-relaxed">
          {soal.pembahasan || 'Belum ada pembahasan.'}
        </p>
      </div>

      {/* Pengaturan */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-5">
          Pengaturan Soal
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <p className="text-sm text-gray-400 mb-2">Kategori</p>
            <p className="text-sm font-medium text-gray-700">
              {soal.kategori || '-'}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400 mb-2">Tingkat Kesulitan</p>
            <p className="text-sm font-medium text-gray-700">
              {soal.tingkat || '-'}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400 mb-2">Status</p>
            {soal.aktif ? (
              <span className="inline-flex items-center gap-1 text-sm font-medium text-green-600">
                <CheckCircle size={16} />
                Aktif
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-sm font-medium text-gray-500">
                <EyeOff size={16} />
                Nonaktif
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DetailSoal
