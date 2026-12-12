import React from 'react'
import { QrCode, Smartphone, Send } from 'lucide-react'

// Sesuaikan path dengan lokasi asset milikmu
import iconSiswa from '../../assets/Tugas/icon-siswa.png'
import backgroundBukit from '../../assets/Tugas/background-bukit.png'
import iconBuku from '../../assets/Tugas/icon-buku.png'

function HeroTugas() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-gradient-to-b from-[#E8F8F1] via-[#A4DFD0] to-[#36B994] px-5 pb-52 pt-25 font-poppins sm:px-8 sm:pb-60 md:min-h-[750px] md:pt-28 lg:min-h-screen lg:px-14">

      {/* Main Content */}
      <div className="relative z-20 mx-auto grid min-h-[550px] max-w-[1350px] items-center gap-12 md:grid-cols-2 md:gap-8 lg:gap-16">

        {/* Left Content */}
        <div className="relative z-20 pb-20 text-center md:pb-0 md:text-left">

          <h1 className="font-hollywood text-2xl font-black uppercase leading-tight tracking-wide text-transparent [-webkit-text-stroke:1px_white] sm:text-4xl md:text-5xl lg:text-[56px]">
            Akses Latihan
            <br />
            Melalui QR Code
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-[#465D57] sm:text-base md:mx-0 md:text-lg">
            Pindai QR Code di samping menggunakan kamera
            handphone atau aplikasi pemindai QR untuk
            mengerjakan latihan soal.
          </p>

        </div>

        {/* Right QR Card */}
        <div className="relative z-20 mx-auto w-full max-w-[390px] md:ml-auto">

          {/* Label Scan */}
          <div className="relative z-20 mx-auto flex w-[65%] items-center justify-center gap-3 rounded-t-2xl bg-[#25A783] px-4 py-3 text-white shadow-md sm:py-4">
            <QrCode size={23} />
            <span className="text-sm font-semibold sm:text-base">
              Scan di sini
            </span>
          </div>

          {/* Main Card */}
          <div className="relative -mt-1 rounded-2xl bg-white px-5 pb-6 pt-10 shadow-[0_6px_12px_rgba(0,0,0,0.2)] sm:px-8 sm:pb-8">

            {/* Decorative Send Icon */}
            <Send
              size={27}
              className="absolute right-5 top-5 -rotate-12 text-[#25A783]"
            />

            {/* QR Code */}
            <div className="mx-auto flex aspect-square w-[72%] max-w-[210px] items-center justify-center rounded-2xl border-[3px] border-[#25A783] bg-white p-3 sm:w-[75%]">

              {/* Placeholder QR Code */}
              <QrCode
                className="h-full w-full text-black"
                strokeWidth={2.2}
              />

            </div>

            {/* Instruction */}
            <div className="mx-auto mt-5 flex max-w-[280px] items-center justify-center gap-3 rounded-xl bg-[#DDF3EB] px-3 py-3 text-center">

              <Smartphone
                size={22}
                className="shrink-0 text-[#465D57]"
              />

              <p className="text-[10px] leading-relaxed text-[#465D57] sm:text-xs">
                Arahkan kamera ke QR Code dan
                buka link yang muncul.
              </p>

            </div>

          </div>
        </div>

      </div>

      {/* Ilustrasi Siswa */}
      <img
        src={iconSiswa}
        alt="Ilustrasi siswa siap belajar"
        className="pointer-events-none absolute bottom-0 left-0 z-20 w-[150px] object-contain object-bottom sm:w-[210px] md:w-[240px] lg:w-[300px]"
      />

      {/* Tumpukan Buku */}
      <img
        src={iconBuku}
        alt=""
        className="pointer-events-none absolute bottom-0 left-[25%] z-10 w-[145px] object-contain object-bottom sm:left-[25%] sm:w-[200px] md:left-[24%] md:w-[230px] lg:w-[280px]"
      />

      {/* Background Bukit */}
      <img
        src={backgroundBukit}
        alt=""
        className="pointer-events-none absolute bottom-0 left-0 z-0 w-full object-cover object-bottom"
      />

    </section>
  )
}

export default HeroTugas
