
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

// Import 4 icon materi
import iconObjek from '../../assets/what/icon-objek.png'
import iconObservasi from '../../assets/what/icon-observasi.png'
import iconKerangka from '../../assets/what/icon-kerangka.png'
import iconMenyunting from '../../assets/what/icon-menyunting.png'

// Import background ilustrasi
import backgroundLampu from '../../assets/what/background-lampu.png'
import backgroundSiswa from '../../assets/what/background-siswa-daun.png'

const What = () => {

  const materials = [
    {
      icon: iconObjek,
      title: 'Objek dan Tujuan',
      description: 'Menentukan fokus tulisan dan arah target pembaca',
    },
    {
      icon: iconObservasi,
      title: 'Observasi Pancaindra',
      description: 'Mengumpulkan data detail sensori objek',
    },
    {
      icon: iconKerangka,
      title: 'Kerangka dan Bahasa',
      description: 'Menyusun struktur baku dan kaidah diksi spesifik',
    },
    {
      icon: iconMenyunting,
      title: 'Menyunting Teks',
      description: 'Memeriksa ketepatan ejaan dan keterbacaan',
    },
  ]

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#EFFAF6] via-[#B9E8D9] to-[#59C5A5] px-5 py-12 font-poppins sm:px-8 sm:py-14 md:min-h-[460px] md:px-10 md:py-7 lg:px-12">

      {/* Background Lampu - Layer Paling Belakang */}
      <img
        src={backgroundLampu}
        alt=""
        className="pointer-events-none absolute right-3 top-5 z-0 w-16 sm:right-8 sm:w-20 md:right-[7%] md:top-10 md:w-28 lg:w-32"
      />

      {/* Container */}
      <div className="relative z-30 mx-auto max-w-[1200px]">

        {/* Heading */}
        <div className="relative z-30 mb-8 text-center md:mb-9">

          <h2 className="text-2xl font-bold leading-tight text-[#555555] sm:text-3xl md:text-4xl lg:text-[40px]">
            <span className="text-[#299F80]">
              Apa yang akan
            </span>{' '}
            kamu pelajari?
          </h2>

          <p className="mx-auto mt-3 max-w-[520px] text-xs leading-relaxed text-[#53635D] sm:text-sm md:text-[14px]">
            Yuk kenali berbagai materi tentang teks deskripsi yang akan
            membantumu memahami, menulis, dan menghasilkan
            teks deskripsi dengan baik
          </p>

        </div>

        {/* Content */}
        <div className="relative">

          {/* Daftar Materi */}
          <div className="relative z-30 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 md:w-[68%] md:gap-4 lg:w-[66%]">

            {materials.map((item, index) => (
              <div
                key={index}
                className="flex min-h-[94px] items-center gap-3 rounded-xl border border-white/60 bg-[#F8FBFC]/95 px-3 py-3 shadow-[0_3px_5px_rgba(0,0,0,0.16)] transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:min-h-[100px] sm:gap-3.5 sm:px-3.5 md:gap-3 md:px-3"
              >

                {/* Icon Materi */}
                <div className="flex w-[68px] shrink-0 items-center justify-center sm:w-[72px]">
                  <img
                    src={item.icon}
                    alt=""
                    className="h-[68px] w-[68px] object-contain sm:h-[72px] sm:w-[72px]"
                  />
                </div>

                {/* Informasi Materi */}
                <div className="min-w-0 flex-1">

                  <h3 className="text-sm font-bold leading-snug text-[#555555] sm:text-[15px] md:text-sm lg:text-[15px]">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs leading-[1.45] text-[#555555] sm:text-[13px]">
                    {item.description}
                  </p>

                </div>

              </div>
            ))}

          </div>

          {/* Tombol Semua Materi */}
          <div className="relative z-30 mt-5 md:w-[68%] lg:w-[66%]">

            <Link
              to="/belajar"
              className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#279F7D] px-5 py-2.5 text-sm font-medium text-white shadow-[0_2px_4px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#188667] hover:shadow-md sm:w-auto sm:px-6"
            >
              Pelajari Semua Materi
              <ArrowRight size={21} />
            </Link>

          </div>

          {/* Ilustrasi Siswa dan Daun - Desktop */}
          <div className="pointer-events-none absolute bottom-[-28px] right-[-15px] z-10 hidden w-[40%] max-w-[480px] md:block lg:right-0 lg:w-[42%]">

            <img
              src={backgroundSiswa}
              alt="Ilustrasi siswa sedang membaca buku"
              className="h-auto w-full object-contain object-bottom animate-floating-siswa"
            />

          </div>

          {/* Ilustrasi Siswa dan Daun - Mobile */}
          <div className="pointer-events-none relative z-10 mx-auto mt-6 w-[88%] max-w-[340px] md:hidden">

            <img
              src={backgroundSiswa}
              alt="Ilustrasi siswa sedang membaca buku"
              className="h-auto w-full object-contain object-bottom animate-floating-siswa"
            />

          </div>

        </div>

      </div>

    </section>
  )
}

export default What
