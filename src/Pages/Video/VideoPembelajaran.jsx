
import React, { useEffect, useMemo, useState } from 'react'
import {
  Film,
  Play,
  Clock3,
  Search,
  X,
  Video,
  RefreshCw,
} from 'lucide-react'
import { getVideoAktif } from '../../services/videoService'

function formatDurasi(durasi) {
  if (!durasi) return 'Durasi tidak tersedia'

  const menit = Math.floor(durasi / 60)
  const detik = durasi % 60

  return `${menit}:${String(detik).padStart(2, '0')} menit`
}

function VideoPembelajaran() {
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [kategoriAktif, setKategoriAktif] = useState('Semua')
  const [kataKunci, setKataKunci] = useState('')
  const [videoTerpilih, setVideoTerpilih] = useState(null)

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true)
        setError('')

        const data = await getVideoAktif()
        setVideos(data || [])
      } catch (err) {
        console.error('Gagal mengambil video:', err)
        setError('Video pembelajaran gagal dimuat. Silakan coba kembali.')
      } finally {
        setLoading(false)
      }
    }

    fetchVideos()
  }, [])

  const daftarKategori = useMemo(() => {
    const kategori = [...new Set(
      videos.map((video) => video.kategori).filter(Boolean)
    )]

    return ['Semua', ...kategori]
  }, [videos])

  const videoDitampilkan = useMemo(() => {
    return videos.filter((video) => {
      const sesuaiKategori =
        kategoriAktif === 'Semua' || video.kategori === kategoriAktif

      const sesuaiPencarian =
        video.judul?.toLowerCase().includes(kataKunci.toLowerCase()) ||
        video.deskripsi?.toLowerCase().includes(kataKunci.toLowerCase())

      return sesuaiKategori && sesuaiPencarian
    })
  }, [videos, kategoriAktif, kataKunci])

  const tutupPlayer = () => setVideoTerpilih(null)

  useEffect(() => {
    if (!videoTerpilih) return

    const handleEscape = (event) => {
      if (event.key === 'Escape') tutupPlayer()
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [videoTerpilih])

  return (
    <main className="min-h-screen bg-[#F2FAF6] pb-20 pt-28 font-poppins sm:pt-32">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#36B994] via-[#25A783] to-[#168568] px-5 py-16 text-white sm:px-8 sm:py-20">
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-28 -left-12 h-72 w-72 rounded-full bg-white/10" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/30 bg-white/15 shadow-lg backdrop-blur-sm">
            <Film size={32} />
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/80 sm:text-sm">
            Media Pembelajaran Deskriva
          </p>

          <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
            Video Pembelajaran
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            Pelajari materi teks deskripsi melalui video pembelajaran
            yang menarik dan mudah dipahami.
          </p>

          <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-5 py-2 text-xs font-medium text-white backdrop-blur-sm sm:text-sm">
            <Video size={16} />
            Belajar lebih mudah dengan video
          </div>
        </div>
      </section>

      {/* Daftar Video */}
      <section className="mx-auto max-w-7xl px-5 pt-12 sm:px-8 sm:pt-16">

        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#25A783]">
              Koleksi Materi
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#20352E] sm:text-3xl">
              Jelajahi Video
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Pilih video dan mulai pelajari materi yang tersedia.
            </p>
          </div>

          <div className="relative w-full md:max-w-xs">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={kataKunci}
              onChange={(e) => setKataKunci(e.target.value)}
              placeholder="Cari video pembelajaran..."
              className="w-full rounded-full border border-gray-200 bg-white py-3 pl-11 pr-5 text-sm outline-none transition focus:border-[#25A783] focus:ring-2 focus:ring-[#25A783]/15"
            />
          </div>
        </div>

        {/* Filter Kategori */}
        {!loading && !error && videos.length > 0 && (
          <div className="mb-8 flex flex-wrap gap-2">
            {daftarKategori.map((kategori) => (
              <button
                key={kategori}
                type="button"
                onClick={() => setKategoriAktif(kategori)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                  kategoriAktif === kategori
                    ? 'bg-[#25A783] text-white shadow-md shadow-[#25A783]/20'
                    : 'border border-gray-200 bg-white text-gray-600 hover:border-[#25A783] hover:text-[#25A783]'
                }`}
              >
                {kategori}
              </button>
            ))}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex min-h-[300px] flex-col items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#25A783]/20 border-t-[#25A783]" />
            <p className="mt-5 text-sm font-medium text-gray-500">
              Memuat video pembelajaran...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="flex min-h-[250px] flex-col items-center justify-center rounded-3xl border border-red-100 bg-white px-5 text-center">
            <Video size={40} className="text-red-400" />
            <p className="mt-4 font-semibold text-gray-700">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25A783] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#168568]"
            >
              <RefreshCw size={16} />
              Muat Ulang
            </button>
          </div>
        )}

        {/* Video Kosong */}
        {!loading && !error && videos.length === 0 && (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#25A783]/30 bg-white px-5 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E7F7F0] text-[#25A783]">
              <Film size={30} />
            </div>
            <h3 className="mt-5 text-lg font-bold text-gray-700">
              Belum Ada Video Pembelajaran
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-gray-500">
              Video pembelajaran akan ditampilkan di sini setelah tersedia.
              Silakan kunjungi kembali halaman ini nanti.
            </p>
          </div>
        )}

        {/* Hasil Pencarian Kosong */}
        {!loading && !error && videos.length > 0 && videoDitampilkan.length === 0 && (
          <div className="rounded-3xl bg-white px-5 py-16 text-center">
            <Search size={35} className="mx-auto text-gray-300" />
            <h3 className="mt-4 font-bold text-gray-700">
              Video Tidak Ditemukan
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Coba gunakan kata kunci atau kategori yang berbeda.
            </p>
          </div>
        )}

        {/* Grid Video */}
        {!loading && !error && videoDitampilkan.length > 0 && (
          <>
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Menampilkan <span className="font-bold text-[#25A783]">{videoDitampilkan.length}</span> video
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {videoDitampilkan.map((video) => (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => setVideoTerpilih(video)}
                  className="group overflow-hidden rounded-2xl border border-gray-100 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#25A783]/10"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-[#D9F4E9] to-[#A9E3CF]">
                    {video.thumbnail_url ? (
                      <img
                        src={video.thumbnail_url}
                        alt={video.judul}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[#25A783]">
                        <Film size={48} />
                      </div>
                    )}

                    <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition group-hover:bg-black/30">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[#25A783] shadow-lg transition duration-300 group-hover:scale-110">
                        <Play size={24} fill="currentColor" />
                      </div>
                    </div>

                    {video.durasi > 0 && (
                      <span className="absolute bottom-3 right-3 rounded-md bg-black/75 px-2 py-1 text-[11px] font-medium text-white">
                        {formatDurasi(video.durasi)}
                      </span>
                    )}
                  </div>

                  {/* Informasi Video */}
                  <div className="p-5">
                    <span className="inline-block rounded-full bg-[#E7F7F0] px-3 py-1 text-[10px] font-bold text-[#168568] sm:text-xs">
                      {video.kategori || 'Materi'}
                    </span>

                    <h3 className="mt-3 line-clamp-2 text-base font-bold leading-snug text-[#20352E] transition group-hover:text-[#25A783]">
                      {video.judul}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-gray-500 sm:text-sm">
                      {video.deskripsi || 'Video pembelajaran teks deskripsi.'}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-xs text-gray-400">
                        <Clock3 size={14} />
                        {formatDurasi(video.durasi)}
                      </span>

                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#25A783]">
                        Tonton Video
                        <Play size={13} fill="currentColor" />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </section>

      {/* Video Player Modal */}
      {videoTerpilih && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={tutupPlayer}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-4 sm:p-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#25A783]">
                  {videoTerpilih.kategori || 'Video Pembelajaran'}
                </span>
                <h3 className="mt-1 text-base font-bold text-[#20352E] sm:text-xl">
                  {videoTerpilih.judul}
                </h3>
              </div>

              <button
                type="button"
                onClick={tutupPlayer}
                aria-label="Tutup video"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-red-50 hover:text-red-500"
              >
                <X size={20} />
              </button>
            </div>

            <div className="aspect-video bg-black">
              <video
                key={videoTerpilih.id}
                src={videoTerpilih.video_url}
                controls
                autoPlay
                playsInline
                className="h-full w-full"
              >
                Browser kamu tidak mendukung pemutar video.
              </video>
            </div>

            {videoTerpilih.deskripsi && (
              <div className="p-4 sm:p-5">
                <h4 className="text-sm font-bold text-[#20352E]">
                  Deskripsi Video
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">
                  {videoTerpilih.deskripsi}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  )
}

export default VideoPembelajaran
