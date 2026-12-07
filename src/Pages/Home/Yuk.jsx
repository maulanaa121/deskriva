
import { Play, ArrowRight, BookOpen, ClipboardList } from 'lucide-react'

// Sesuaikan path dengan lokasi asset wave milikmu
import waveTop from '../../assets/home/wave-top.png'

function Yuk() {
  return (
    <section className="relative min-h-[430px] overflow-hidden bg-[#F2F7FA] font-poppins sm:min-h-[480px] lg:min-h-[520px]">

      {/* Wave Background */}
      <img
        src={waveTop}
        alt=""
        className="absolute left-0 top-0 z-10 h-auto w-full"
      />

      {/* Content */}
      <div className="relative z-20 mx-auto flex min-h-[430px] max-w-[1200px] flex-col items-center justify-center px-5 pb-12 pt-32 text-center sm:min-h-[480px] sm:px-8 sm:pt-40 lg:min-h-[520px] lg:pt-44">

        {/* Heading */}
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold leading-tight text-[#465D57] sm:text-3xl md:text-4xl lg:text-[42px]">
            Yuk Mulai Belajar Sekarang
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-[#58645F] sm:text-sm md:text-base">
            Jangan ragu untuk mulai belajar! Mari pahami, amati,
            latih, dan uji pemahamanmu tentang teks deskripsi
            dengan cara yang menyenangkan.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-8">

          {/* Mulai Belajar */}
          <a
            href="/belajar"
            className="group flex min-w-[180px] items-center justify-center gap-2 rounded-lg bg-[#25A783] px-5 py-2.5 text-sm font-medium text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#15803D] hover:shadow-lg"
          >
            <Play size={17} fill="currentColor" />
            Mulai Belajar
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

          {/* Coba Quiz */}
          <a
            href="/quiz"
            className="group flex min-w-[160px] items-center justify-center gap-2 rounded-lg border-[1.5px] border-[#25A783] px-5 py-2.5 text-sm font-medium text-[#25A783] transition-all duration-300 hover:-translate-y-1 hover:bg-[#25A783] hover:text-white"
          >
            <ClipboardList size={17} />
            Coba Quiz
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

        </div>

      </div>
    </section>
  )
}

export default Yuk
