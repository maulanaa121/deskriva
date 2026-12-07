
import {
  BookOpen,
  Languages,
  Lightbulb,
  NotebookPen,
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
    badge: '#3298D0',
    background: '#A9DDF5',
  },
  {
    number: '02',
    title: 'Contoh Video & Teks',
    description:
      'Amati penerapan teks deskripsi lewat tayangan visual dan bacaan.',
    icon: Languages,
    badge: '#78C82B',
    background: '#CFF0C9',
  },
  {
  number: '03',
  title: 'Latihan Soal QR Code',
  description:
    'Pindai QR Code untuk mengakses latihan soal dan menguji pemahamanmu.',
  icon: Lightbulb,
  badge: '#B45DE0',
  background: '#DCC3F7',
},
  {
    number: '04',
    title: 'Kerjakan Quiz',
    description:
      'Uji sejauh mana pemahamanmu setelah mempelajari seluruh materi.',
    icon: NotebookPen,
    badge: '#EF5B5B',
    background: '#F9C8CC',
  },
]

function How() {
  return (
    <section className="relative overflow-hidden bg-[#25A783] px-5 py-16 font-poppins sm:px-8 md:py-20">

      <div className="relative mx-auto max-w-[1400px]">

        {/* Heading */}
        <div className="mb-14 text-center md:mb-16">
          <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl lg:text-[42px]">
            <span className="text-white">Bagaimana </span>
            <span className="text-[#465D57]">
              Cara Belajarnya?
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-white sm:text-sm md:text-base">
            Ikuti langkah-langkah sederhana berikut untuk memahami
            <br className="hidden sm:block" />
            dan menguasai materi teks deskripsi.
          </p>
        </div>

        {/* Cards Container */}
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 justify-items-center gap-y-12 sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-4 lg:gap-x-10 lg:gap-y-0">

          {steps.map((step, index) => {
            const Icon = step.icon

            return (
              <div
                key={step.number}
                className="group relative w-full max-w-[270px] lg:max-w-none"
              >

                
{/* Card */}
<div className="relative flex h-[400px] flex-col overflow-hidden rounded-[18px] shadow-[0_5px_8px_rgba(0,0,0,0.18)] transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl">

  {/* Top Icon Area */}
  <div
    className="flex h-[130px] shrink-0 items-center justify-center"
    style={{ backgroundColor: step.background }}
  >
    <Icon
      size={58}
      strokeWidth={2.2}
      className="text-[#56605C] transition-transform duration-300 group-hover:scale-110"
    />
  </div>

  
{/* Bottom Content */}
<div className="relative -mt-5 flex flex-1 flex-col rounded-t-[24px] bg-[#F2F7F9] px-5 pb-6 pt-5">

  <h3 className="text-base font-bold leading-snug text-[#505957] sm:text-lg">
    {step.title}
  </h3>

  {/* Deskripsi hanya untuk card selain nomor 3 */}
  {index !== 2 && (
    <p className="mt-2 text-sm leading-relaxed text-[#58645F]">
      {step.description}
    </p>
  )}

  {/* QR Code khusus card nomor 3 */}
  {index === 2 && (
    <div className="flex flex-1 items-center justify-center pt-3">
      <div className="rounded-lg bg-white p-3 shadow-sm">
        <QrCode
          size={150}
          strokeWidth={2.2}
          className="text-black"
        />
      </div>
    </div>
  )}

</div>

</div>


                {/* Number Badge */}
                <div
                  className="absolute -left-2 -top-2 z-20 flex h-[27px] min-w-[44px] items-center justify-center rounded-full px-3 text-xs font-bold text-white shadow-sm"
                  style={{ backgroundColor: step.badge }}
                >
                  {step.number}
                </div>

                {/* Arrow Connector */}
                {index !== steps.length - 1 && (
                  <div className="absolute -right-[34px] top-[48%] z-30 hidden -translate-y-1/2 lg:block">
                    <ArrowRight
                      size={34}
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
