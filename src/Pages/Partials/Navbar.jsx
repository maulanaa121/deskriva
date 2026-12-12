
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
  Sparkles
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
      name: 'video Pembelajaran',
      path: '/video-pembelajaran',
      icon: Film
    },
    {
      name: 'contoh teks deskripsi',
      path: '/contoh-teks-deskripsi',
      icon: Lightbulb
    },
    {
      name: 'refleksi',
      path: '/refleksi',
      icon: Sparkles
    },
    {
      name: 'profil pembuat',
      path: '/profil-pembuat',
      icon: User
    },
  ]

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 md:text-base lg:text-lg ${
      isActive
        ? 'bg-[#63E6B2] text-[#286F5B]'
        : 'text-[#555555] hover:bg-green-50'
    }`

  return (
    <nav className="absolute left-1/2 top-4 z-50 w-[94%] max-w-full -translate-x-1/2 font-poppins">

      <div className="flex items-center justify-between rounded-full border border-gray-200/80 bg-white/90 px-5 py-3 shadow-[0_4px_12px_rgba(0,0,0,0.15)] backdrop-blur-md md:px-7 lg:px-10">

        {/* Logo */}
        <NavLink
          to="/"
          onClick={() => setIsOpen(false)}
          className="flex shrink-0 items-center"
        >
          <img
            src={Logo}
            alt="Deskriva"
            className="h-8 w-auto object-contain sm:h-9 md:h-10"
          />
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 md:flex lg:gap-3">

          {navItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={linkClass}
              >
                <Icon size={19} strokeWidth={2.2} />
                <span>{item.name}</span>
              </NavLink>
            )
          })}

          {/* Coba Quiz */}
          <NavLink
            to="/quiz"
            className="ml-2 rounded-full bg-gradient-to-r from-[#36B994] to-[#168568] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md lg:px-7 lg:text-lg"
          >
            Coba Quiz
          </NavLink>

        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-[#286F5B] transition hover:bg-green-50 md:hidden"
          aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      <div
        className={`absolute left-0 right-0 top-[calc(100%+10px)] overflow-hidden rounded-2xl border border-gray-200/80 bg-white/95 shadow-lg backdrop-blur-md transition-all duration-300 md:hidden ${
          isOpen
            ? 'visible translate-y-0 opacity-100'
            : 'invisible -translate-y-2 opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-2 p-4">

          {navItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={() => setIsOpen(false)}
                className={linkClass}
              >
                <Icon size={20} strokeWidth={2.2} />
                <span>{item.name}</span>
              </NavLink>
            )
          })}

          {/* Mobile Quiz Button */}
          <NavLink
            to="/quiz"
            onClick={() => setIsOpen(false)}
            className="mt-1 flex items-center justify-center rounded-full bg-gradient-to-r from-[#36B994] to-[#168568] px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:shadow-md"
          >
            Coba Quiz
          </NavLink>

        </div>
      </div>

    </nav>
  )
}

export default Navbar
