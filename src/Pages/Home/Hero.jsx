import backgroundFigure from '../../assets/home/background-figure.png'
import backgroundBukit from '../../assets/home/background-bukit.png'
import backgroundSiswa from '../../assets/home/bg-siswa.png'
import backgroundMatahari from '../../assets/home/matahari.png'

function Hero() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#EFFAF6] via-[#A4DFD0] to-[#36B994]">

      {/* Matahari */}
      <img
        src={backgroundMatahari}
        alt=""
        className="absolute -left-3 -top-1 w-44 md:w-94"
      />

      {/* Dekorasi kanan atas */}
      <img
        src={backgroundFigure}
        alt=""
        className="absolute right-0 top-24 z-10 w-84 rotate-3 md:right-5 md:top-28 md:w-150"
      />

      {/* Hero Content */}
      <section className="relative z-20 mx-auto flex h-screen md:min-h-screen max-w-[1400px] items-center px-6 md:pb-24 md:pt-36 md:px-12 lg:px-16">

        <div className="relative z-30 w-full md:w-[48%]">

          <h1 className="max-w-xl text-4xl font-hollywood font-black uppercase leading-tight tracking-wide text-[#239B7B] drop-shadow-[2px_3px_0px_white] sm:text-5xl lg:text-6xl">
            Jelajahi Dunia
            <br />
            Melalui Kata
          </h1>

          <div className="mt-7 max-w-lg text-[#465D57] font-poppins">
            <h2 className="mb-1 text-base font-semibold md:text-lg">
              Hai Sobat Literasi!
            </h2>

            <p className="text-sm leading-relaxed md:text-base">
              Pernahkah Kamu menggambarkan Tempat Favorit,
              hewan kesayangan, atau benda yang kamu sukai.
              Melalui tulisan? Yuk Belajar Menulis Teks
              deskripsi dengan cara yang seru, kreatif, dan interaktif.
            </p>
          </div>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3 font-poppins">

            <a
              href="/belajar"
              className="flex items-center gap-2 rounded-lg bg-[#3298D0] px-4 py-2 text-sm font-medium text-white shadow-md transition hover:-translate-y-1 hover:bg-[#2185BD]"
            >
              <span>▶</span>
              Mulai Belajar
            </a>

            <a
              href="/belajar"
              className="flex items-center gap-2 rounded-lg border-2 border-[#399D83] px-4 py-2 text-sm font-medium text-[#386F60] transition hover:bg-[#399D83] hover:text-white"
            >
              <span>▤</span>
              Kenali Materi
            </a>

          </div>
        </div>

        {/* Ilustrasi Siswa */}
        <div className="pointer-events-none absolute bottom-0 right-0 z-20 w-[65%] md:w-[58%] lg:w-[55%]">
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
