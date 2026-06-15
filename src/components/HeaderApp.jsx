import React, { useState } from 'react'
import GirlCartoon from './GirlCartoon'

export default function HeaderApp() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Contact']

  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm">
        <nav className="max-w-7xl mx-auto px-5 lg:px-8 py-4 flex items-center justify-between">

          {/* Logo */}
          <h1 className="text-3xl md:text-4xl font-black uppercase tracking-widest bg-gradient-to-r from-pink-500 via-rose-400 to-fuchsia-500 bg-clip-text text-transparent animate-bounce hover:scale-110 transition-all duration-500 cursor-pointer">
            Hetvi
          </h1>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8 font-medium text-gray-700">
            {navLinks.map(link => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} className="hover:text-pink-500 transition-colors duration-300 relative group">
                  {link}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-400 rounded transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>

          {/* Resume Button Desktop */}
          <a
            href="https://hetu289.github.io/My-Protfolio/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:block px-5 py-2 bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white rounded-full font-semibold hover:scale-105 transition-all duration-300 shadow-md hover:shadow-pink-300"
          >
            Portfolio ↗
          </a>

          {/* Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5" aria-label="Toggle menu">
            <span className={`w-7 h-0.5 bg-pink-500 transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-7 h-0.5 bg-pink-500 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-7 h-0.5 bg-pink-500 transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </nav>

        {/* Mobile Menu */}
        <div className={`md:hidden bg-pink-50 shadow-lg overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-72 py-4' : 'max-h-0'}`}>
          <ul className="flex flex-col items-center gap-5 font-medium text-gray-700">
            {navLinks.map(link => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="hover:text-pink-500 transition-colors duration-300">{link}</a>
              </li>
            ))}
            <li>
              <a href="https://hetu289.github.io/My-Protfolio/" target="_blank" rel="noopener noreferrer" className="px-5 py-2 bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white rounded-full font-semibold">Portfolio ↗</a>
            </li>
          </ul>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-rose-50 to-fuchsia-50 overflow-hidden relative pt-20">

        {/* Grid Background */}
        <div className="absolute inset-0 opacity-15">
          <div className="h-full w-full bg-[linear-gradient(to_right,#f9a8d4_1px,transparent_1px),linear-gradient(to_bottom,#f9a8d4_1px,transparent_1px)] bg-[size:50px_50px]" />
        </div>

        {/* Floating blobs */}
        <div className="absolute top-24 left-10 w-32 h-32 bg-pink-200 rounded-full blur-3xl opacity-40 animate-pulse" />
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-fuchsia-200 rounded-full blur-3xl opacity-30 animate-pulse" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 w-full">

          <h2 className="text-center text-2xl sm:text-4xl md:text-5xl font-bold mb-2 text-gray-800">
            Hetvi Makasana
          </h2>

          <p className="text-center text-pink-500 text-sm sm:text-lg md:text-xl mb-6 sm:mb-10 font-medium px-2">
            AI-Enabled Frontend Developer | React · Tailwind CSS · JavaScript
          </p>

          {/* Mobile: cartoon centered, then text below */}
          <div className="flex flex-col items-center sm:hidden mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-pink-400/20 blur-3xl rounded-full scale-125" />
              <GirlCartoon className="relative z-10 w-48 object-contain animate-[bounce_4s_ease-in-out_infinite] drop-shadow-2xl" />
            </div>
            <h1 className="font-black uppercase text-slate-800 tracking-tight text-[2.8rem] text-center leading-tight mt-2">
              PORT<span className="text-pink-400">FOLIO</span>
            </h1>
          </div>

          {/* Tablet + Desktop: PORT[GIRL]FOLIO inline */}
          <div className="hidden sm:flex relative justify-center items-center">
            <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2">
              <div className="w-32 h-1 bg-gradient-to-r from-pink-400 to-transparent rounded-full" />
            </div>
            <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2">
              <div className="w-32 h-1 bg-gradient-to-l from-pink-400 to-transparent rounded-full" />
            </div>

            <h1 className="font-black uppercase text-slate-800 flex items-end justify-center leading-none tracking-tight text-[5rem] md:text-[8rem] lg:text-[10rem] xl:text-[12rem]">
              <span>PORT</span>

              {/* Girl Cartoon in the middle */}
              <div className="relative mx-2">
                <div className="absolute inset-0 bg-pink-400/20 blur-3xl rounded-full scale-125" />
                <GirlCartoon className="relative z-10 w-52 md:w-64 lg:w-80 object-contain animate-[bounce_4s_ease-in-out_infinite] hover:scale-110 transition-all duration-500 drop-shadow-2xl" />
              </div>

              <span>FOLIO</span>
            </h1>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 sm:mt-12 flex flex-wrap justify-center gap-3 sm:gap-4">
            <a href="#projects" className="px-6 sm:px-8 py-3 bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white rounded-full hover:scale-105 transition-all duration-300 shadow-lg shadow-pink-200 font-semibold text-sm sm:text-base">
              View Projects
            </a>
            <a href="#contact" className="px-6 sm:px-8 py-3 border-2 border-slate-800 rounded-full hover:bg-slate-800 hover:text-white transition-all duration-300 font-semibold text-sm sm:text-base">
              Contact Me
            </a>
          </div>

          {/* Social links */}
          <div className="mt-6 sm:mt-8 flex justify-center gap-6">
            <a href="https://github.com/Hetu289" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-pink-500 transition-colors duration-300 text-2xl">
              <i className="fa-brands fa-github" />
            </a>
            <a href="https://www.linkedin.com/in/makasana-hetvi-71308028a" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-pink-500 transition-colors duration-300 text-2xl">
              <i className="fa-brands fa-linkedin" />
            </a>
            <a href="mailto:hetvimakasana289@gmail.com" className="text-gray-500 hover:text-pink-500 transition-colors duration-300 text-2xl">
              <i className="fa-regular fa-envelope" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
