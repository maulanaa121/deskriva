import instagramIcon from '../../assets/home/insta.svg'
import tiktokIcon from '../../assets/home/tik.svg'
import whatsappIcon from '../../assets/home/whatss.svg'

// Sesuaikan path dengan lokasi logo Deskriva milikmu
import logo from '../../assets/Logo-deskriva.png'

function Footer() {
  return (
    <footer className="bg-[#0F1928] px-6 py-10 font-poppins text-white sm:px-10 lg:px-16">

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.8fr] lg:gap-16">

        {/* Brand */}
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">

          <img
            src={logo}
            alt="Logo Deskriva"
            className="mb-3 h-auto w-[190px] object-contain"
          />

          <p className="max-w-[310px] text-sm leading-relaxed text-gray-200">
            Media Pembelajaran Interaktif untuk
            memahami dan menulis teks deskripsi
            dengan cara yang menyenangkan.
          </p>

        </div>

        {/* Navigation */}
        <div className="text-center sm:text-left">

          <h3 className="mb-3 text-lg font-bold">
            Menu
          </h3>

          <ul className="space-y-1.5 text-sm text-gray-200">

            <li>
              <a
                href="/"
                className="transition-colors duration-200 hover:text-[#25A783]"
              >
                Beranda
              </a>
            </li>

            <li>
              <a
                href="/belajar"
                className="transition-colors duration-200 hover:text-[#25A783]"
              >
                Belajar
              </a>
            </li>

            <li>
              <a
                href="/kontak"
                className="transition-colors duration-200 hover:text-[#25A783]"
              >
                Kontak
              </a>
            </li>

            <li>
              <a
                href="/quiz"
                className="transition-colors duration-200 hover:text-[#25A783]"
              >
                Quiz
              </a>
            </li>

          </ul>

        </div>

        {/* Contact */}
        <div className="text-center sm:text-left">

          <h3 className="mb-3 text-lg font-bold">
            Kontak
          </h3>

          <div className="space-y-1 text-sm text-gray-200">

            <p>
              <a
                href="mailto:Huna@gmail.com"
                className="transition-colors duration-200 hover:text-[#25A783]"
              >
                Huna@gmail.com
              </a>
            </p>

            <p>Yogyakarta, Indonesia</p>

          </div>

          
{/* Social Media */}
<div className="mt-4 flex items-center justify-center gap-4 sm:justify-start">

  {/* Instagram */}
  <a
    href="http://instagram.com/maulanafjnr/"
    aria-label="Instagram"
    className="transition-all duration-300 hover:-translate-y-1 hover:opacity-70"
  >
    <img
      src={instagramIcon}
      alt="Instagram"
      className="h-5 w-5 object-contain"
    />
  </a>

  {/* TikTok */}
  <a
    href="https://www.tiktok.com/@maulanafjnr"
    aria-label="TikTok"
    className="transition-all duration-300 hover:-translate-y-1 hover:opacity-70"
  >
    <img
      src={tiktokIcon}
      alt="TikTok"
      className="h-5 w-5 object-contain"
    />
  </a>

  {/* WhatsApp */}
  <a
    href="https://wa.me/088806834354"
    aria-label="WhatsApp"
    className="transition-all duration-300 hover:-translate-y-1 hover:opacity-70"
  >
    <img
      src={whatsappIcon}
      alt="WhatsApp"
      className="h-5 w-5 object-contain"
    />
  </a>

</div>


        </div>

      </div>

    </footer>
  )
}

export default Footer
