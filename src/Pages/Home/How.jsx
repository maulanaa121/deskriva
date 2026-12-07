
import React from 'react'
import {
  BookOpen,
  Languages,
  Lightbulb,
  GraduationCap,
  ArrowRight,
  QrCode,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Pelajari Materi',
    description:
      'Pahami teori dasar, struktur, dan aturan penulisan teks deskripsi.',
    icon: BookOpen,
    color: '#3298D0',
    bg: '#B9E1F8',
  },
  {
    number: '02',
    title: 'Contoh Video & Teks',
    description:
      'Amati penerapan teks deskripsi lewat tayangan visual dan bacaan.',
    icon: Languages,
    color: '#78C82B',
    bg: '#D0F0C3',
  },
  {
    number: '03',
    title: 'Latihan Soal Barcode',
    description:
      'Uji pemahamanmu melalui latihan soal dengan memindai barcode.',
    icon: Lightbulb,
    color: '#A85AD8',
    bg: '#E2C8FA',
  },
  {
    number: '04',
    title: 'Kerjakan Quiz',
    description:
      'Uji sejauh mana pemahamanmu setelah mempelajari seluruh materi.',
    icon: GraduationCap,
    color: '#EF5C5C',
    bg: '#FFD0D0',
  },
]

const How = () => {
  return (
    <section className="relative overflow-hidden bg-[#25A783] px-5 py-16 font-poppins sm:px-8 md:py-20">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-[#F5C451]/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1400px]">

        {/* Section Heading */}
        <div className="mb-12 text-center md:mb-16">
          <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
            Bagaimana <span className="text-[#F5C451]">Cara Belajarnya?</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm md:text-base">
            Ikuti langkah-langkah sederhana berikut untuk memahami
            dan menguasai materi teks deskripsi.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4 xl:gap-10">

          {steps.map((step, index) => {
            const Icon = step.icon

            return (
              <div key={step.number} className="relative">

                {/* Card */}
                <div className="group relative mx-auto w-full max-w-[290px] overflow-visible rounded-2xl shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

                  {/* Number Badge */}
                  <div
                    className="absolute -left-2 -top-3 z-20 rounded-full px-4 py-1 text-xs font-bold text-white shadow-md"
                    style={{ backgroundColor: step.color }}
                  >
                    {step.number}
                  </div>

                  {/* Icon Area */}
                  <div
                    className="flex h-[105px] items-center justify-center rounded-t-2xl transition-colors duration-300"
                    style={{ backgroundColor: step.bg }}
                  >
                    <Icon
                      size={52}
                      strokeWidth={2}
                      className="text-[#4B5B56] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                    />
                  </div>

                  {/* Content Area */}
                  <div className="min-h-[145px] rounded-b-2xl bg-[#F7FBFA] px-5 py-5">
                    <h3 className="text-base font-bold text-[#455B53]">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#64736D]">
                      {step.description}
                    </p>

                    {/* QR Code Illustration for Step 3 */}
                    {index === 2 && (
                      <div className="mt-3 flex justify-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-md border-2 border-[#D9E8E1] bg-white">
                          <QrCode
                            size={42}
                            strokeWidth={2.5}
                            className="text-black"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Arrow Between Cards */}
                {index !== steps.length - 1 && (
                  <div className="pointer-events-none absolute -right-9 top-1/2 z-10 hidden -translate-y-1/2 xl:block">
                    <ArrowRight
                      size={36}
                      strokeWidth={3}
                      className="text-white"
                    />
                  </div>
                )}

              </div>
            )
          })}

        </div>
      </div>
    </section>
  )
}

export default How
