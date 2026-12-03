
import React from 'react'

// Import 4 icon
import iconMedia from '../../assets/why/iconMedia.png'
import iconPembelajaran from '../../assets/why/iconPembelajaran.png'
import iconMenulis from '../../assets/why/iconMenulis.png'
import iconKemampuan from '../../assets/why/iconKemampuan.png'

const Why = () => {

  const features = [
    {
      icon: iconMedia,
      title: 'Media Belajar Interaktif',
      description:
        'Menyajikan Materi Teks Deskripsi dengan Tampilan yang Menarik dan Mudah dipahami.',
      bg: 'bg-[#F5F0DC]',
      text: 'text-[#C99A20]',
    },
    {
      icon: iconPembelajaran,
      title: 'Pembelajaran Lebih Menarik',
      description:
        'Menggabungkan Materi, Contoh, dan Latihan agar Belajar lebih Seru dan Tidak Membosankan.',
      bg: 'bg-[#D9ECF7]',
      text: 'text-[#26759B]',
    },
    {
      icon: iconMenulis,
      title: 'Melatih Kemampuan Menulis',
      description:
        'Membantu Siswa Memahami Cara Menulis teks deskripsi dengan langkah langkah yang jelas.',
      bg: 'bg-[#D7EFEB]',
      text: 'text-[#28836E]',
    },
    {
      icon: iconKemampuan,
      title: 'Melatih Kemampuan Menulis',
      description:
        'Membantu Siswa Memahami Cara Menulis teks deskripsi dengan langkah langkah yang jelas.',
      bg: 'bg-[#F1DEDE]',
      text: 'text-[#A13A3A]',
    },
  ]

  return (
    <section className="relative bg-[#F1F8FA] px-5 py-16 font-poppins sm:px-8 sm:py-20 md:px-12 lg:px-16">

      <div className="mx-auto max-w-[1100px]">

        {/* Heading */}
        <div className="mb-8 text-center sm:mb-10">

          <h2 className="text-2xl font-bold text-[#555555] sm:text-3xl md:text-4xl lg:text-5xl">
            Kenapa Ada{' '}
            <span className="text-[#299F80]">
              Website Ini?
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-[#555555] sm:text-sm md:text-base">
            Website Ini Dikembangkan Sebagai Media Pembelajaran Interaktif
            Untuk Mendukung Proses Belajar Menulis Teks Deskripsi Kelas VII
          </p>

        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 md:gap-6">

          {features.map((feature, index) => (
            <div
              key={index}
              className={`flex min-h-[130px] items-center gap-4 rounded-2xl ${feature.bg} p-4 transition duration-300 hover:-translate-y-1 hover:shadow-md sm:min-h-[145px] sm:gap-5 sm:p-5 md:p-6`}
            >

              {/* Icon */}
              <div className="flex w-[28%] shrink-0 items-center justify-center sm:w-[25%]">
                <img
                  src={feature.icon}
                  alt=""
                  className="h-16 w-full max-w-[90px] object-contain sm:h-20 sm:max-w-[105px]"
                />
              </div>

              {/* Text */}
              <div className="flex-1">
                <h3 className={`text-sm font-bold leading-snug ${feature.text} sm:text-base md:text-lg`}>
                  {feature.title}
                </h3>

                <p className={`mt-1 text-xs leading-relaxed ${feature.text} sm:text-sm`}>
                  {feature.description}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Why
