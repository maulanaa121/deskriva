
import backgroundFigure from '../../assets/home/background-figure.png'
import backgroundBukit from '../../assets/home/background-bukit.png'
import backgroundSiswa from '../../assets/home/bg-siswa.png'
import backgroundMatahari from '../../assets/home/matahari.png'

function Hero() {
  return (
    <main className="relative isolate min-h-[760px] overflow-hidden bg-gradient-to-b from-[#EFFAF6] via-[#A4DFD0] to-[#36B994] sm:min-h-[850px] lg:min-h-screen">

      {/* Matahari */}
      <img
        src={backgroundMatahari}
        alt=""
        className="pointer-events-none absolute -left-8 -top-5 z-0 w-32 sm:w-48 md:w-64 lg:w-80"
      />

      {/* Dekorasi kanan */}
      <img
        src={backgroundFigure}
        alt=""
        className="pointer-events-none absolute -right-12 top-126 z-0 w-44 rotate-3 opacity-70 sm:right-0 sm:top-32 sm:w-64 md:w-80 lg:right-5 lg:top-28 lg:w-[600px] lg:opacity-100"
      />

      {/* Hero Content */}
      <section className="relative z-20 mx-auto flex min-h-[760px] max-w-[1400px] flex-col px-5 pb-[330px] pt-36 sm:min-h-[850px] sm:px-8 sm:pb-[390px] sm:pt-40 md:px-12 md:pb-[430px] lg:min-h-screen lg:flex-row lg:items-center lg:px-16 lg:pb-24 lg:pt-32">

        {/* Text Content */}
        <div className="relative z-30 mx-auto w-full text-center sm:max-w-2xl lg:mx-0 lg:w-[48%] lg:max-w-none lg:text-left">

          <h1 className="font-hollywood text-[2rem] font-black uppercase leading-[1.15] tracking-wide text-[#239B7B] drop-shadow-[2px_3px_0px_white] sm:text-5xl md:text-6xl lg:max-w-xl lg:text-6xl xl:text-7xl">
            Jelajahi Dunia
            <br />
            Melalui Kata
          </h1>

          <div className="mx-auto mt-5 max-w-lg font-poppins text-[#465D57] sm:mt-7 lg:mx-0">

            <h2 className="mb-2 text-sm font-semibold sm:text-lg md:text-xl">
              Hai Sobat Literasi!
            </h2>

            <p className="text-xs leading-relaxed sm:text-sm md:text-base">
              Pernahkah kamu menggambarkan tempat favorit,
              hewan kesayangan, atau benda yang kamu sukai
              melalui tulisan? Yuk, belajar menulis teks
              deskripsi dengan cara yang seru, kreatif, dan interaktif.
            </p>

          </div>

          {/* Buttons */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 font-poppins sm:mt-7 lg:justify-start">

            <a
              href="/belajar"
              className="flex items-center gap-2 rounded-lg bg-[#3298D0] px-4 py-2.5 text-xs font-medium text-white shadow-md transition duration-300 hover:-translate-y-1 hover:bg-[#2185BD] sm:px-5 sm:py-3 sm:text-sm"
            >
              <span>▶</span>
              Mulai Belajar
            </a>

            <a
              href="/belajar"
              className="flex items-center gap-2 rounded-lg border-2 border-[#399D83] px-4 py-2.5 text-xs font-medium text-[#386F60] transition duration-300 hover:-translate-y-1 hover:bg-[#399D83] hover:text-white sm:px-5 sm:py-3 sm:text-sm"
            >
              <span>▤</span>
              Kenali Materi
            </a>

          </div>
        </div>

        {/* Ilustrasi Siswa */}
        <div className="pointer-events-none absolute bottom-5 left-1/2 z-20 w-[85%] max-w-[420px] -translate-x-1/2 sm:bottom-0 sm:w-[70%] sm:max-w-[500px] md:w-[65%] md:max-w-[580px] lg:bottom-0 lg:left-auto lg:right-0 lg:w-[58%] lg:max-w-none lg:translate-x-0 xl:w-[55%]">

          <img
            src={backgroundSiswa}
            alt="Ilustrasi siswa sedang belajar dan menulis"
            className="h-auto w-full object-contain object-bottom animate-floating-siswa"
          />

        </div>

      </section>

      {/* Dekorasi Bukit */}
      <img
        src={backgroundBukit}
        alt=""
        className="pointer-events-none absolute bottom-0 left-0 z-10 w-full"
      />

    </main>
  )
}

export default Hero
