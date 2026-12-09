
import React from 'react'
import { ChevronRight } from 'lucide-react'

import backgroundBukit from '../../assets/Belajar/bg-bukit.png'
import iconAwan from '../../assets/Belajar/icon-awan.png'
import iconBuku from '../../assets/Belajar/icon-buku-terbuka.png'

const materials = [
  {
    number: '1',
    title: 'Pengertian',
    description:
      'Memahami hakikat teks deskripsi sebagai tulisan yang melukiskan objek, tempat, atau suasana secara rinci agar pembaca seolah melihat dan merasakannya langsung.',
    link: '/belajar/pengertian',
    side: 'right',
  },
  {
    number: '2',
    title: 'Tujuan',
    description:
      'Mengenali sasaran utama penulisan untuk memberikan gambaran yang jelas, hidup, dan menyentuh emosi pembaca terhadap suatu objek.',
    link: '/belajar/tujuan',
    side: 'left',
  },
  {
    number: '3',
    title: 'Kaidah Kebahasaan',
    description:
      'Menguasai unsur bahasa khas seperti kata sifat, kata kerja indrawi, kata khusus, dan majas agar penggambaran terasa lebih nyata.',
    link: '/belajar/kaidah-kebahasaan',
    side: 'right',
  },
  {
    number: '4',
    title: 'Struktur',
    description:
      'Menyusun alur tulisan secara runtut mulai dari identifikasi umum, rincian deskripsi bagian, hingga kesan atau simpulan akhir.',
    link: '/belajar/struktur',
    side: 'left',
  },
  {
    number: '5',
    title: 'Langkah-Langkah',
    description:
      'Menerapkan tahapan praktis mulai dari memilih objek, mengamati dengan pancaindra, menyusun kerangka, menulis draf, hingga menyuntingnya.',
    link: '/belajar/langkah-langkah',
    side: 'right',
  },
]

// Card Materi
function MaterialCard({ item }) {
  return (
    <div className="relative w-full rounded-xl bg-[#25A783] px-4 py-4 text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:px-5 sm:py-5">

      {/* Panah Card */}
      <div
        className={`absolute top-7 hidden h-0 w-0 border-y-[12px] border-y-transparent md:block ${
          item.side === 'right'
            ? 'left-[-12px] border-r-[12px] border-r-[#25A783]'
            : 'right-[-12px] border-l-[12px] border-l-[#25A783]'
        }`}
      />

      <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-white/80 sm:text-xs">
        Submateri {item.number}
      </p>

      <h3 className="text-sm font-bold sm:text-base">
        {item.title}
      </h3>

      <p className="mt-1.5 text-xs leading-relaxed text-white/90 sm:text-sm">
        {item.description}
      </p>

      <a
        href={item.link}
        className="mt-3 inline-flex items-center gap-1 rounded-full border border-white/80 px-3 py-1 text-xs font-medium text-white transition-all duration-300 hover:bg-white hover:text-[#25A783]"
      >
        Pelajari
        <ChevronRight size={14} />
      </a>

    </div>
  )
}

function BelajarSection() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-gradient-to-b from-[#36B994] via-[#A4DFD0] to-[#F0FAF6] px-5 pb-52 pt-25 font-poppins sm:px-8 sm:pb-60 sm:pt-26 md:pt-35">

      {/* Background Awan Kiri */}
      <img
        src={iconAwan}
        alt=""
        className="pointer-events-none absolute left-3 top-5 z-0 w-20 sm:left-8 sm:top-8 sm:w-28 lg:w-36"
      />

      {/* Background Awan Kanan */}
      <img
        src={iconAwan}
        alt=""
        className="pointer-events-none absolute right-3 top-16 z-0 w-20 sm:right-8 sm:top-64 sm:w-28 lg:right-12 lg:w-36"
      />

      {/* Heading */}
      <div className="relative z-10 mx-auto max-w-4xl text-center">

        <h1 className="font-hollywood text-2xl font-black uppercase leading-tight tracking-wide text-transparent [-webkit-text-stroke:1px_white] sm:text-4xl md:text-5xl lg:text-[56px]">
          Petualangan Belajar
          <br />
          Dimulai dari Sini
        </h1>

        <p className="mt-4 text-xs font-medium leading-relaxed text-white sm:text-sm md:text-base">
          Ikuti langkah-langkah pembelajaran berikut untuk memahami
          <br className="hidden sm:block" />
          dan menguasai materi teks deskripsi.
        </p>

      </div>

      {/* Ilustrasi Buku */}
      <img
        src={iconBuku}
        alt="Buku terbuka"
        className="pointer-events-none absolute left-[7%] top-[230px]  w-28 rotate-[-5deg] sm:left-[10%] sm:top-[240px] sm:w-36 md:left-[13%] md:top-[360px] md:w-44 lg:left-[12%] lg:w-52 "
      />

      {/* Roadmap Materi */}
      <div className="relative z-10 mx-auto mt-20 max-w-[1000px] sm:mt-28 md:mt-32">

        {/* Garis Vertikal Desktop */}
        <div className="absolute bottom-0 left-1/2 top-0 hidden w-[5px] -translate-x-1/2 rounded-full bg-[#25A783] md:block" />

        {/* Garis Vertikal Mobile */}
        <div className="absolute bottom-0 left-[22px] top-0 w-[4px] rounded-full bg-[#25A783] md:hidden" />

        <div className="flex flex-col gap-10 sm:gap-12 md:gap-12">

          {materials.map((item) => (
            <div
              key={item.number}
              className="relative grid min-h-[150px] grid-cols-[46px_1fr] items-center gap-4 md:grid-cols-[1fr_70px_1fr] md:gap-0"
            >

              {/* Card Kiri */}
              <div className={`col-start-2 row-start-1 md:col-start-1 ${
                item.side === 'left' ? 'block md:pr-8' : 'hidden'
              }`}>
                <MaterialCard item={item} />
              </div>

              {/* Nomor Roadmap */}
              <div className="relative z-20 col-start-1 row-start-1 flex justify-center md:col-start-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-[#25A783] bg-white text-2xl font-semibold text-[#25A783] shadow-sm transition-transform duration-300 hover:scale-110 sm:h-[54px] sm:w-[54px] sm:text-3xl">
                  {item.number}
                </div>
              </div>

              {/* Card Kanan */}
              <div className={`col-start-2 row-start-1 md:col-start-3 md:pl-8 ${
                item.side === 'right' ? 'block' : 'hidden md:block'
              }`}>
                {item.side === 'right' && (
                  <MaterialCard item={item} />
                )}
              </div>

            </div>
          ))}

        </div>
      </div>

      {/* Background Bukit */}
      <img
        src={backgroundBukit}
        alt=""
        className="pointer-events-none absolute bottom-0 left-0 z-0 w-full object-cover object-bottom"
      />

    </section>
  )
}

export default BelajarSection
