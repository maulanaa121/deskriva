
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Save } from 'lucide-react'
import {
  getSoalById,
  updateSoal,
} from '../../../services/soalService'

const pilihanAwal = {
  A: '',
  B: '',
  C: '',
  D: '',
}

function EditSoal() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    pertanyaan: '',
    pilihan: pilihanAwal,
    jawaban_benar: '',
    pembahasan: '',
    kategori: '',
    tingkat: 'Mudah',
    aktif: true,
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Mengambil data soal berdasarkan ID
  useEffect(() => {
    const fetchSoal = async () => {
      try {
        setLoading(true)
        setError('')

        const data = await getSoalById(id)

        setForm({
          pertanyaan: data.pertanyaan || '',
          pilihan: {
            ...pilihanAwal,
            ...(data.pilihan || {}),
          },
          jawaban_benar: data.jawaban_benar || '',
          pembahasan: data.pembahasan || '',
          kategori: data.kategori || '',
          tingkat: data.tingkat || 'Mudah',
          aktif: data.aktif ?? true,
        })
      } catch (err) {
        console.error(err)
        setError(err.message || 'Gagal mengambil data soal.')
      } finally {
        setLoading(false)
      }
    }

    if (id) fetchSoal()
  }, [id])

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handlePilihanChange = (huruf, value) => {
    setForm((prev) => ({
      ...prev,
      pilihan: {
        ...prev.pilihan,
        [huruf]: value,
      },
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setSuccess('')

    if (!form.jawaban_benar) {
      setError('Silakan tentukan jawaban yang benar.')
      return
    }

    if (Object.values(form.pilihan).some((item) => !item.trim())) {
      setError('Semua pilihan jawaban harus diisi.')
      return
    }

    try {
      setSaving(true)

      await updateSoal(id, {
        ...form,
        pertanyaan: form.pertanyaan.trim(),
        pembahasan: form.pembahasan.trim(),
      })

      setSuccess('Soal berhasil diperbarui!')

      setTimeout(() => {
        navigate('/admin/soal')
      }, 1000)
    } catch (err) {
      console.error('Gagal memperbarui soal:', err)
      setError(err.message || 'Gagal memperbarui soal.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-12 text-center text-gray-500">
        Memuat data soal...
      </div>
    )
  }

  if (error && !form.pertanyaan) {
    return (
      <div className="bg-white rounded-2xl p-6">
        <p className="text-red-600 mb-4">{error}</p>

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

        <h2 className="text-2xl font-bold text-gray-800">
          Edit Soal
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Perbarui informasi soal pembelajaran.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Pertanyaan */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-5">
            Informasi Pertanyaan
          </h3>

          <label className="block text-sm font-medium text-gray-700 mb-2">
            Pertanyaan <span className="text-red-500">*</span>
          </label>

          <textarea
            name="pertanyaan"
            value={form.pertanyaan}
            onChange={handleChange}
            required
            rows={4}
            className="w-full border border-gray-200 rounded-xl p-4 text-sm outline-none focus:border-[#25A783] resize-none"
          />
        </div>

        {/* Pilihan Jawaban */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-5">
            Pilihan Jawaban
          </h3>

          <div className="space-y-4">
            {Object.entries(form.pilihan).map(([huruf, value]) => (
              <div key={huruf}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pilihan {huruf} <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  value={value}
                  onChange={(e) =>
                    handlePilihanChange(huruf, e.target.value)
                  }
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#25A783]"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Jawaban dan Pembahasan */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-5">
            Kunci Jawaban dan Pembahasan
          </h3>

          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Jawaban Benar <span className="text-red-500">*</span>
            </label>

            <select
              name="jawaban_benar"
              value={form.jawaban_benar}
              onChange={handleChange}
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#25A783]"
            >
              <option value="">Pilih jawaban benar</option>
              <option value="A">Pilihan A</option>
              <option value="B">Pilihan B</option>
              <option value="C">Pilihan C</option>
              <option value="D">Pilihan D</option>
            </select>
          </div>

          <label className="block text-sm font-medium text-gray-700 mb-2">
            Pembahasan
          </label>

          <textarea
            name="pembahasan"
            value={form.pembahasan}
            onChange={handleChange}
            rows={4}
            className="w-full border border-gray-200 rounded-xl p-4 text-sm outline-none focus:border-[#25A783] resize-none"
          />
        </div>

        {/* Pengaturan */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-5">
            Pengaturan Soal
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Kategori <span className="text-red-500">*</span>
              </label>

              <select
                name="kategori"
                value={form.kategori}
                onChange={handleChange}
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#25A783]"
              >
                <option value="">Pilih kategori</option>
                <option value="Pengertian">Pengertian</option>
                <option value="Tujuan">Tujuan</option>
                <option value="Struktur">Struktur</option>
                <option value="Kaidah Kebahasaan">Kaidah Kebahasaan</option>
                <option value="Langkah-Langkah">Langkah-Langkah</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tingkat Kesulitan
              </label>

              <select
                name="tingkat"
                value={form.tingkat}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#25A783]"
              >
                <option value="Mudah">Mudah</option>
                <option value="Sedang">Sedang</option>
                <option value="Sulit">Sulit</option>
              </select>
            </div>
          </div>

          <div className="mt-6">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.aktif}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    aktif: e.target.checked,
                  }))
                }
                className="w-4 h-4 accent-[#25A783]"
              />

              <span className="text-sm text-gray-700">
                Aktifkan soal agar dapat digunakan dalam quiz.
              </span>
            </label>
          </div>
        </div>

        {/* Notifikasi */}
        {error && (
          <div className="bg-red-50 text-red-600 border border-red-100 rounded-xl p-4 text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 text-green-700 border border-green-100 rounded-xl p-4 text-sm">
            {success}
          </div>
        )}

        {/* Tombol */}
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate('/admin/soal')}
            className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50"
          >
            Batal
          </button>

          <button
            type="submit"
            disabled={saving}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25A783] hover:bg-[#208D70] disabled:opacity-60 text-white text-sm font-semibold transition"
          >
            <Save size={17} />
            {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>
        </div>

      </form>
    </div>
  )
}

export default EditSoal
