import React from 'react'
import {
  Home,
  BookOpen,
  QrCode,
  Trophy,
  Sparkles,
} from 'lucide-react'

// Sesuaikan path dengan lokasi asset milikmu
import ilustrasiCara from '../../assets/home/ilustrasi-cara-penggunaan.png'
import backgroundBukit from '../../assets/Belajar/bg-bukit.png'

const steps = [
  {
    number: '01',
    title: 'Kenali Halaman Beranda',
    description:
      'Jelajahi halaman utama Deskriva dan temukan berbagai informasi penting.',
    icon: Home,
    color: '#25A783',
    background: '#E5F6EC',
  },
  {
    number: '02',
    title: 'Pilih Materi Pembelajaran',
    description:
      'Masuk ke halaman Belajar dan pilih materi teks deskripsi yang ingin kamu pelajari.',
    icon: BookOpen,
    color: '#C99B19',
    background: '#FFF8DF',
  },
  {
    number: '03',
    title: 'Kerjakan Latihan Soal',
    description:
      'Pindai QR Code yang tersedia dan kerjakan latihan untuk mengasah pemahamanmu.',
    icon: QrCode,
    color: '#25A783',
    background: '#E5F6EC',
  },
  {
    number: '04',
    title: 'Ikuti Quiz',
    description:
      'Selesaikan quiz untuk mengetahui sejauh mana kamu memahami materi.',
    icon: Trophy,
    color: '#C99B19',
    background: '#FFF8DF',
  },
]

function CaraPenggunaan() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F2FAF6] px-5 pb-40 pt-16 font-poppins sm:px-8 sm:pb-48 sm:pt-20 lg:px-12 lg:pt-24">

      {/* Dekorasi Background */}
      <div className="pointer-events-none absolute -left-20 -top-20 -z-10 h-64 w-64 rounded-full bg-[#DDF3E8] opacity-60 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1350px]">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">

          {/* Label */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#25A783] px-6 py-2.5 text-sm font-bold text-white shadow-sm sm:text-base">
            <Sparkles size={18} />
            Cara Penggunaan
            <Sparkles size={18} />
          </div>

          <h2 className="text-3xl font-bold leading-tight text-[#465D57] sm:text-4xl md:text-5xl lg:text-[52px]">
            Cara Menggunakan{' '}
            <span className="text-[#25A783]">
              Deskriva
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#58645F] sm:text-base md:text-lg">
            Ikuti panduan sederhana berikut untuk mulai belajar
            menulis teks deskripsi dengan mudah dan menyenangkan.
          </p>

        </div>

        {/* Main Content */}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">

          {/* Ilustrasi Sebelah Kiri */}
          <div className="relative mx-auto w-full max-w-[580px]">

            {/* Lingkaran dekorasi */}
            <div className="absolute left-[10%] top-[8%] -z-10 h-[75%] w-[80%] rounded-[45%] bg-[#DDF3E8]" />

            {/* Ilustrasi */}
            <img
              src={ilustrasiCara}
              alt="Siswa sedang menggunakan website Deskriva"
              className="relative z-10 mx-auto h-auto w-full object-contain transition-transform duration-500 hover:scale-[1.02]"
            />

          </div>

          {/* Panduan Sebelah Kanan */}
          <div className="flex flex-col gap-4 sm:gap-5">

            {steps.map((step) => {
              const Icon = step.icon

              return (
                <div
                  key={step.number}
                  className="group flex items-center gap-3 rounded-[20px] px-4 py-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:gap-5 sm:px-6 sm:py-6"
                  style={{
                    backgroundColor: step.background,
                  }}
                >

                  {/* Nomor */}
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white shadow-sm sm:h-14 sm:w-14 sm:text-lg"
                    style={{
                      backgroundColor: step.color,
                    }}
                  >
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center sm:h-16 sm:w-16">
                    <Icon
                      size={38}
                      strokeWidth={2.2}
                      style={{ color: step.color }}
                      className="transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11"
                    />
                  </div>

                  {/* Divider */}
                  <div
                    className="hidden h-14 w-[2px] shrink-0 sm:block"
                    style={{
                      backgroundColor: `${step.color}80`,
                    }}
                  />

                  {/* Text */}
                  <div className="min-w-0 flex-1">

                    <h3
                      className="text-sm font-bold leading-snug sm:text-base md:text-lg"
                      style={{ color: '#15803D' }}
                    >
                      {step.title}
                    </h3>

                    <p className="mt-1.5 text-xs leading-relaxed text-[#58645F] sm:text-sm md:text-base">
                      {step.description}
                    </p>

                  </div>

                </div>
              )
            })}

          </div>

        </div>
      </div>

      {/* Background Bukit Bagian Bawah */}
      <img
        src={backgroundBukit}
        alt=""
        className="pointer-events-none absolute bottom-0 left-0 z-0 h-auto w-full object-cover object-bottom"
      />

    </section>
  )
}

export default CaraPenggunaan
