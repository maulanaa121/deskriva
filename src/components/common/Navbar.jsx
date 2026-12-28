
import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  House,
  BookOpen,
  ClipboardCheck,
  Menu,
  X,
  Film,
  Lightbulb,
  User,
  Sparkles,
  Library
} from 'lucide-react'

import Logo from '../../assets/Logo.png'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    {
      name: 'Beranda',
      path: '/',
      icon: House,
      end: true
    },
    {
      name: 'Belajar',
      path: '/belajar',
      icon: BookOpen
    },
    {
      name: 'Tugas',
      path: '/tugas',
      icon: ClipboardCheck
    },
    {
      name: 'Video Pembelajaran',
      path: '/video-pembelajaran',
      icon: Film
    },
    {
      name: 'Contoh Teks Deskripsi',
      path: '/contoh-teks-deskripsi',
      icon: Lightbulb
    },
    {
      name: 'Refleksi',
      path: '/refleksi',
      icon: Sparkles
    },
    {
      name: 'Daftar Pustaka',
      path: '/daftar-pustaka',
      icon: Library
    },
    {
      name: 'Profil Pembuat',
      path: '/profil-pembuat',
      icon: User
    },
  ]

  const linkClass = ({ isActive }) =>
    `flex w-full items-center gap-2 whitespace-nowrap rounded-full
    px-3 py-2 text-sm font-medium transition-all duration-300
    ${
      isActive
        ? 'bg-[#63E6B2] text-[#286F5B]'
        : 'text-[#555555] hover:bg-green-50'
    }`

  const closeMenu = () => setIsOpen(false)

  return (
    <nav className="fixed left-1/2 top-3 z-50 w-[calc(100%-24px)] 
  -translate-x-1/2 font-poppins sm:top-4 sm:w-[94%] 
  2xl:max-w-[1600px]">

      {/* Main Navbar */}
      <div className="flex min-h-[64px] items-center justify-between 
        gap-3 rounded-full border border-gray-200/80 
        bg-white/90 px-4 py-3 shadow-[0_4px_12px_rgba(0,0,0,0.15)] 
        backdrop-blur-md sm:min-h-[72px] sm:px-6 2xl:px-8">

        {/* Logo */}
        <NavLink
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center"
        >
          <img
            src={Logo}
            alt="Deskriva"
            className="h-7 w-auto object-contain 
              sm:h-8 lg:h-9"
          />
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 2xl:flex">

          {navItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={linkClass}
              >
                <Icon size={16} strokeWidth={2.2} />
                <span>{item.name}</span>
              </NavLink>
            )
          })}

          {/* Quiz Button */}
          <NavLink
            to="/quiz"
            className="ml-1 shrink-0 whitespace-nowrap rounded-full
              bg-gradient-to-r from-[#36B994] to-[#168568]
              px-5 py-2.5 text-sm font-medium text-white
              shadow-sm transition-all duration-300
              hover:-translate-y-0.5 hover:shadow-md"
          >
            Coba Quiz
          </NavLink>

        </div>

        {/* Mobile & Tablet Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 shrink-0 items-center 
            justify-center rounded-full text-[#286F5B] 
            transition hover:bg-green-50 2xl:hidden"
          aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>

      {/* Mobile & Tablet Navigation */}
      <div
        className={`absolute left-0 right-0 top-[calc(100%+10px)]
          overflow-hidden rounded-2xl border border-gray-200/80
          bg-white/95 shadow-lg backdrop-blur-md
          transition-all duration-300 2xl:hidden
          ${
            isOpen
              ? 'visible translate-y-0 opacity-100'
              : 'invisible -translate-y-2 opacity-0 pointer-events-none'
          }`}
      >

        <div className="flex max-h-[75vh] flex-col gap-2 
          overflow-y-auto p-3 sm:p-4">

          {navItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `${linkClass({ isActive })}
                  ${isActive ? 'bg-[#63E6B2]' : ''}`
                }
              >
                <Icon size={19} strokeWidth={2.2} />
                <span>{item.name}</span>
              </NavLink>
            )
          })}

          {/* Mobile Quiz Button */}
          <NavLink
            to="/quiz"
            onClick={closeMenu}
            className="mt-1 flex items-center justify-center
              rounded-full bg-gradient-to-r from-[#36B994] 
              to-[#168568] px-5 py-3 text-sm font-medium 
              text-white shadow-sm transition hover:shadow-md"
          >
            Coba Quiz
          </NavLink>

        </div>
      </div>

    </nav>
  )
}

export default Navbar
