
import { useEffect, useMemo, useState } from 'react'
import {
  Search,
  Eye,
  Clock,
  CheckCircle2,
  XCircle,
  Trophy,
  Users,
  RefreshCw,
  BookOpen,
  X,
  LoaderCircle,
} from 'lucide-react'

import {
  getRiwayatQuiz,
  getDetailHasilQuiz,
} from '../../../services/soalService'

function RiwayatQuiz() {
  const [riwayat, setRiwayat] = useState([])
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('semua')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [selectedHasil, setSelectedHasil] = useState(null)
  const [detailJawaban, setDetailJawaban] = useState([])
  const [loadingDetail, setLoadingDetail] = useState(false)
  const [detailError, setDetailError] = useState('')

  const fetchRiwayat = async () => {
    try {
      setLoading(true)
      setError('')

      const data = await getRiwayatQuiz()
      setRiwayat(data)
    } catch (err) {
      console.error(err)
      setError(err.message || 'Gagal mengambil riwayat Quiz.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRiwayat()
  }, [])

  const filteredRiwayat = useMemo(() => {
    return riwayat.filter((item) => {
      const cocokNama = item.nama_peserta
        .toLowerCase()
        .includes(search.toLowerCase())

      const cocokStatus =
        filterStatus === 'semua' || item.status === filterStatus

      return cocokNama && cocokStatus
    })
  }, [riwayat, search, filterStatus])

  const statistik = useMemo(() => {
    const selesai = riwayat.filter(
      (item) => item.status !== 'sedang_dikerjakan'
    )

    const rataRata = selesai.length
      ? Math.round(
          selesai.reduce((total, item) => total + item.nilai, 0) /
          selesai.length
        )
      : 0

    return {
      total: riwayat.length,
      selesai: selesai.length,
      rataRata,
    }
  }, [riwayat])

  const bukaDetail = async (hasil) => {
    setSelectedHasil(hasil)
    setDetailJawaban([])
    setDetailError('')
    setLoadingDetail(true)

    try {
      const data = await getDetailHasilQuiz(hasil.id)
      setDetailJawaban(data)
    } catch (err) {
      console.error(err)
      setDetailError(err.message || 'Gagal mengambil detail jawaban.')
    } finally {
      setLoadingDetail(false)
    }
  }

  const formatTanggal = (tanggal) => {
    if (!tanggal) return '-'

    return new Date(tanggal).toLocaleString('id-ID', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  }

  const formatDurasi = (detik) => {
    if (detik == null) return '-'

    const menit = Math.floor(detik / 60)
    const sisaDetik = detik % 60

    return `${menit} menit ${sisaDetik} detik`
  }

  const statusLabel = (status) => {
    if (status === 'selesai') return 'Selesai'
    if (status === 'waktu_habis') return 'Waktu Habis'
    return 'Sedang Dikerjakan'
  }

  const statusStyle = (status) => {
    if (status === 'selesai') {
      return 'bg-green-50 text-green-700'
    }

    if (status === 'waktu_habis') {
      return 'bg-red-50 text-red-600'
    }

    return 'bg-amber-50 text-amber-700'
  }

  return (
    <div className="space-y-7">

      {/* Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Riwayat Hasil Quiz
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Lihat hasil pengerjaan Quiz seluruh peserta.
          </p>
        </div>

        <button
          onClick={fetchRiwayat}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25A783] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#208D70] disabled:opacity-60"
        >
          <RefreshCw size={17} className={loading ? 'animate-spin' : ''} />
          Refresh Data
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Statistik */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Peserta</p>
              <h3 className="mt-3 text-3xl font-bold text-gray-800">
                {loading ? '...' : statistik.total}
              </h3>
            </div>

            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Users size={25} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Quiz Diselesaikan</p>
              <h3 className="mt-3 text-3xl font-bold text-gray-800">
                {loading ? '...' : statistik.selesai}
              </h3>
            </div>

            <div className="rounded-xl bg-green-50 p-3 text-green-600">
              <CheckCircle2 size={25} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Rata-rata Nilai</p>
              <h3 className="mt-3 text-3xl font-bold text-gray-800">
                {loading ? '...' : statistik.rataRata}
              </h3>
            </div>

            <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
              <Trophy size={25} />
            </div>
          </div>
        </div>

      </div>

      {/* Tabel Riwayat */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 md:flex-row md:items-center md:justify-between">

          <div>
            <h3 className="font-bold text-gray-800">
              Daftar Peserta
            </h3>

            <p className="mt-1 text-xs text-gray-400">
              Seluruh hasil pengerjaan Quiz.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">

            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari nama peserta..."
                className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#25A783] sm:w-56"
              />
            </div>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-[#25A783]"
            >
              <option value="semua">Semua Status</option>
              <option value="selesai">Selesai</option>
              <option value="waktu_habis">Waktu Habis</option>
              <option value="sedang_dikerjakan">Sedang Dikerjakan</option>
            </select>

          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <LoaderCircle size={30} className="animate-spin text-[#25A783]" />
            <p className="mt-3 text-sm">Memuat riwayat Quiz...</p>
          </div>
        ) : filteredRiwayat.length === 0 ? (
          <div className="py-16 text-center">
            <BookOpen size={35} className="mx-auto text-gray-300" />

            <h4 className="mt-4 font-semibold text-gray-700">
              Data Tidak Ditemukan
            </h4>

            <p className="mt-2 text-sm text-gray-400">
              Belum ada hasil Quiz yang sesuai dengan pencarian.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">

              <thead className="bg-gray-50">
                <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  <th className="px-5 py-4">Peserta</th>
                  <th className="px-5 py-4">Jumlah Soal</th>
                  <th className="px-5 py-4">Benar</th>
                  <th className="px-5 py-4">Salah</th>
                  <th className="px-5 py-4">Nilai</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Aksi</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredRiwayat.map((item) => (
                  <tr key={item.id} className="transition hover:bg-gray-50">

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-gray-800">
                        {item.nama_peserta}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        {formatTanggal(item.created_at)}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {item.total_soal}
                    </td>

                    <td className="px-5 py-4">
                      <span className="font-semibold text-green-600">
                        {item.jumlah_benar}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className="font-semibold text-red-500">
                        {item.jumlah_salah}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className="font-bold text-gray-800">
                        {item.nilai}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle(item.status)}`}>
                        {statusLabel(item.status)}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <button
                        onClick={() => bukaDetail(item)}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#E4F7EF] px-3 py-2 text-xs font-semibold text-[#25A783] transition hover:bg-[#D1F0E3]"
                      >
                        <Eye size={15} />
                        Detail
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}

        {!loading && (
          <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-400">
            Menampilkan {filteredRiwayat.length} dari {riwayat.length} data peserta.
          </div>
        )}

      </div>

      {/* Modal Detail */}
      {selectedHasil && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-xl">

            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white p-5">
              <div>
                <h3 className="text-lg font-bold text-gray-800">
                  Detail Hasil Quiz
                </h3>

                <p className="mt-1 text-xs text-gray-400">
                  Peserta: {selectedHasil.nama_peserta}
                </p>
              </div>

              <button
                onClick={() => setSelectedHasil(null)}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={21} />
              </button>
            </div>

            <div className="space-y-5 p-5">

              {/* Ringkasan */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

                <div className="rounded-xl bg-gray-50 p-3">
                  <p className="text-xs text-gray-400">Total Soal</p>
                  <p className="mt-2 text-xl font-bold text-gray-800">
                    {selectedHasil.total_soal}
                  </p>
                </div>

                <div className="rounded-xl bg-green-50 p-3">
                  <p className="text-xs text-green-600">Benar</p>
                  <p className="mt-2 text-xl font-bold text-green-700">
                    {selectedHasil.jumlah_benar}
                  </p>
                </div>

                <div className="rounded-xl bg-red-50 p-3">
                  <p className="text-xs text-red-500">Salah</p>
                  <p className="mt-2 text-xl font-bold text-red-600">
                    {selectedHasil.jumlah_salah}
                  </p>
                </div>

                <div className="rounded-xl bg-blue-50 p-3">
                  <p className="text-xs text-blue-600">Nilai</p>
                  <p className="mt-2 text-xl font-bold text-blue-700">
                    {selectedHasil.nilai}
                  </p>
                </div>

              </div>

              <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-2">
                  <Clock size={15} />
                  {formatDurasi(selectedHasil.waktu_pengerjaan)}
                </span>

                <span>
                  {formatTanggal(selectedHasil.mulai_pada)}
                </span>
              </div>

              <div className="border-t border-gray-100 pt-5">
                <h4 className="mb-4 font-bold text-gray-800">
                  Detail Jawaban Peserta
                </h4>

                {loadingDetail ? (
                  <div className="py-10 text-center text-gray-400">
                    <LoaderCircle
                      size={28}
                      className="mx-auto animate-spin text-[#25A783]"
                    />
                    <p className="mt-3 text-sm">Memuat detail jawaban...</p>
                  </div>
                ) : detailError ? (
                  <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
                    {detailError}
                  </div>
                ) : detailJawaban.length === 0 ? (
                  <div className="rounded-xl bg-gray-50 p-6 text-center text-sm text-gray-400">
                    Belum ada jawaban yang tersimpan.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {detailJawaban.map((jawaban, index) => (
                      <div
                        key={jawaban.id}
                        className={`rounded-xl border p-4 ${
                          jawaban.benar
                            ? 'border-green-200 bg-green-50/50'
                            : 'border-red-200 bg-red-50/50'
                        }`}
                      >

                        <div className="flex items-start justify-between gap-3">
                          <p className="text-sm font-semibold leading-relaxed text-gray-800">
                            {index + 1}. {jawaban.pertanyaan}
                          </p>

                          {jawaban.benar ? (
                            <CheckCircle2
                              size={20}
                              className="shrink-0 text-green-600"
                            />
                          ) : (
                            <XCircle
                              size={20}
                              className="shrink-0 text-red-500"
                            />
                          )}
                        </div>                        
                            <div className="mt-4 space-y-3 text-sm">

                            {/* Jawaban peserta */}
                            <div className="rounded-lg bg-white p-3">
                                <p className="text-xs font-medium text-gray-400 mb-1">
                                Jawaban Peserta
                                </p>

                                <p className={`font-semibold ${
                                jawaban.benar ? 'text-green-700' : 'text-red-600'
                                }`}>
                                {jawaban.jawaban_dipilih}. {
                                    jawaban.soal?.pilihan?.[jawaban.jawaban_dipilih]
                                    || 'Teks pilihan tidak tersedia'
                                }
                                </p>
                            </div>

                            {/* Jawaban benar */}
                            <div className="rounded-lg bg-white p-3">
                                <p className="text-xs font-medium text-gray-400 mb-1">
                                Jawaban Benar
                                </p>

                                <p className="font-semibold text-green-700">
                                {jawaban.jawaban_benar}. {
                                    jawaban.soal?.pilihan?.[jawaban.jawaban_benar]
                                    || 'Teks pilihan tidak tersedia'
                                }
                                </p>
                            </div>

                            </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            <div className="border-t border-gray-100 p-5 text-right">
              <button
                onClick={() => setSelectedHasil(null)}
                className="rounded-xl bg-gray-100 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-200"
              >
                Tutup
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  )
}

export default RiwayatQuiz
