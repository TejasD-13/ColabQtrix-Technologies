'use client'

import Link from 'next/link'
import { MapPin, Mail, Phone, Globe, ArrowUp } from 'lucide-react'

interface FooterProps {
  companyDescription?: string
  companyLinks?: { label: string; href: string; badge?: string }[]
  address?: string
  emails?: string[]
  phones?: string[]
  website?: string
  copyright?: string
}

const defaultCompanyLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Careers', href: '/careers', badge: "we're hiring" },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
]

const Footer: React.FC<FooterProps> = ({
  companyDescription = 'ColabQtrix Technologies LLP is a technology-driven company specializing in custom software development, cloud platforms, web and mobile applications, UI/UX design, and IT consultancy. We empower businesses with scalable, secure, and user-centric digital solutions, backed by research and innovation. From idea to execution—and beyond—we deliver transformation through technology.',
  companyLinks = defaultCompanyLinks,
  address = 'A-705 Ganga Fernhill Society, Punekar Nagar, Undri, Pune, (M.H.), India- 411060',
  emails = ['contact@colabqtrix.com'],
  phones = ['(+91) - 87998 73735', '(+91) - 7588 495977'],
  website = 'www.colabqtrix.com',
  copyright = '© 2026 ColabQtrix Technologies. All rights reserved.',
}) => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="bg-gray-50 border-t border-gray-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Column 1: About */}
          <div>
          
            <h4 className="font-bold text-gray-900 mb-3">About</h4>
            <p className="text-gray-500 text-sm leading-relaxed">{companyDescription}</p>
          </div>

          {/* Column 2: Company Links */}
          <div>
            <h4 className="font-bold text-gray-900 mb-5">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="text-gray-500 text-sm hover:text-teal-primary transition-colors flex items-center gap-2"
                  >
                    {link.label}
                    {link.badge && (
                      <span className="inline-block bg-teal-light border border-teal-primary/30 text-teal-primary text-[10px] font-semibold px-2 py-0.5 rounded-full">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="font-bold text-gray-900 mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-teal-primary mt-0.5 flex-shrink-0" />
                <span className="text-gray-500 text-sm leading-relaxed">{address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={15} className="text-teal-primary mt-0.5 flex-shrink-0" />
                <div className="flex flex-col gap-0.5">
                  {emails.map((email, idx) => (
                    <a key={idx} href={`mailto:${email}`} className="text-gray-500 text-sm hover:text-teal-primary transition-colors">
                      {email}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={15} className="text-teal-primary mt-0.5 flex-shrink-0" />
                <div className="flex flex-col gap-0.5">
                  {phones.map((phone, idx) => (
                    <span key={idx} className="text-gray-500 text-sm">{phone}</span>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Globe size={15} className="text-teal-primary flex-shrink-0" />
                <a
                  href="https://colabqtrix.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 text-sm hover:text-teal-primary transition-colors"
                >
                  {website}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-gray-200 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">{copyright}</p>

          {/* Visitor counter */}
          <div className="flex items-center gap-2">
            <div className="flex">
              {['0', '0', '0', '6', '5', '1'].map((digit, idx) => (
                <div
                  key={idx}
                  className="w-7 h-9 bg-teal-dark text-white text-sm font-mono font-bold flex items-center justify-center border-r border-teal-primary/40 last:border-0"
                >
                  {digit}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 w-12 h-12 bg-teal-dark text-white rounded-full shadow-lg shadow-teal-dark/40 flex items-center justify-center hover:bg-teal-primary transition-colors z-40"
        aria-label="Back to top"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  )
}

export default Footer
