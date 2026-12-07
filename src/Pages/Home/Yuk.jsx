
import { Play, ArrowRight, ClipboardList } from 'lucide-react'
import waveTop from '../../assets/home/wave-top.png'

function Yuk() {
  return (
    <section className="relative min-h-[580px] overflow-hidden bg-[#F2F7FA] font-poppins sm:min-h-[620px] lg:min-h-[680px] -mt-2">

      {/* Wave Background */}
      <img
        src={waveTop}
        alt=""
        className="absolute left-0 -top- z-10 h-auto w-full"
      />

      {/* Content */}
      <div className="relative z-20 mx-auto flex min-h-[580px] max-w-[1200px] flex-col items-center justify-center px-5 pb-12 pt-56 text-center sm:min-h-[620px] sm:px-8 sm:pt-64 lg:min-h-[680px] lg:pt-72">

        {/* Heading */}
        <div className="max-w-4xl">
          <h2 className="text-3xl font-bold leading-tight text-[#465D57] sm:text-4xl md:text-5xl lg:text-[54px]">
            Yuk Mulai Belajar Sekarang
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-[#58645F] sm:text-lg md:text-xl">
            Jangan ragu untuk mulai belajar! Mari pahami, amati,
            latih, dan uji pemahamanmu tentang teks deskripsi
            dengan cara yang menyenangkan.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">

          {/* Mulai Belajar */}
          <a
            href="/belajar"
            className="group flex min-w-[220px] items-center justify-center gap-3 rounded-lg bg-[#25A783] px-7 py-3.5 text-lg font-medium text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#15803D] hover:shadow-lg"
          >
            <Play size={21} fill="currentColor" />
            Mulai Belajar
            <ArrowRight
              size={21}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

          {/* Coba Quiz */}
          <a
            href="/quiz"
            className="group flex min-w-[200px] items-center justify-center gap-3 rounded-lg border-2 border-[#25A783] px-7 py-3.5 text-lg font-medium text-[#25A783] transition-all duration-300 hover:-translate-y-1 hover:bg-[#25A783] hover:text-white"
          >
            <ClipboardList size={21} />
            Coba Quiz
            <ArrowRight
              size={21}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

        </div>
      </div>
    </section>
  )
}

export default Yuk
