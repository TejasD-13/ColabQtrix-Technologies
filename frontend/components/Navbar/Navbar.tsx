'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, Mail, Phone } from 'lucide-react'

interface NavbarProps {
  email?: string
  phone?: string
}

const Navbar: React.FC<NavbarProps> = ({
  email = 'contact@colabqtrix.com',
  phone = '(+91) - 87998 73735',
}) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('Home')

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Prevent body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileMenuOpen])

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '#contact' },
  ]

  const closeMenu = () => setMobileMenuOpen(false)

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-md' : 'bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex items-center justify-between h-24">

            {/* Logo + Desktop Nav */}
            <div className="flex items-center gap-12">
              <Link href="/" className="flex items-center gap-3">
                <div className="relative w-12 h-12">
                  <Image
                    src="/images/logo.png"
                    alt="ColabQtrix Logo"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="leading-tight">
                  <p className="text-lg font-semibold text-gray-700">ColabQtrix</p>
                  <p className="text-[10px] text-gray-400 tracking-widest uppercase">Technologies</p>
                </div>
              </Link>

              <ul className="hidden md:flex items-center gap-8">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      onClick={() => setActiveLink(link.label)}
                      className={`text-[15px] font-medium relative pb-1 ${
                        activeLink === link.label
                          ? 'text-gray-900 border-b-2 border-gray-400'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Desktop contact info */}
            <div className="hidden md:flex items-center text-sm text-gray-600 gap-2">
              <a href={`mailto:${email}`} className="hover:text-gray-900 transition">{email}</a>
              <span className="text-gray-400">|</span>
              <a href={`tel:${phone.replace(/\s/g, '')}`} className="hover:text-gray-900 transition">{phone}</a>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 text-gray-700 hover:text-teal-primary transition-colors"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={26} />
            </button>

          </nav>
        </div>
      </header>

      {/* ── Backdrop ── */}
      <div
        className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 md:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* ── Left Slide-in Drawer ── */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-white z-[70] shadow-2xl flex flex-col transition-transform duration-300 ease-in-out md:hidden ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <Link href="/" onClick={closeMenu} className="flex items-center gap-2">
            <div className="relative w-9 h-9">
              <Image src="/images/logo.png" alt="ColabQtrix Logo" fill className="object-contain" />
            </div>
            <span className="font-semibold text-gray-800 text-sm">ColabQtrix</span>
          </Link>
          <button
            onClick={closeMenu}
            className="p-1.5 rounded text-gray-500 hover:text-teal-primary transition-colors"
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-4 py-8">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => {
                    setActiveLink(link.label)
                    closeMenu()
                  }}
                  className={`flex items-center px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    activeLink === link.label
                      ? 'bg-teal-light text-teal-primary'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-teal-primary'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Drawer footer — contact */}
        <div className="px-6 py-6 border-t border-gray-100 space-y-3">
          <a
            href={`mailto:${email}`}
            className="flex items-center gap-3 text-sm text-gray-500 hover:text-teal-primary transition-colors"
          >
            <Mail size={15} className="text-teal-primary flex-shrink-0" />
            {email}
          </a>
          <a
            href={`tel:${phone.replace(/\s/g, '')}`}
            className="flex items-center gap-3 text-sm text-gray-500 hover:text-teal-primary transition-colors"
          >
            <Phone size={15} className="text-teal-primary flex-shrink-0" />
            {phone}
          </a>
        </div>
      </aside>
    </>
  )
}

export default Navbar