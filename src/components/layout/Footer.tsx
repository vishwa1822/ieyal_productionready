import { Link } from 'react-router-dom'
import { Globe, ChevronDown } from 'lucide-react'
import { company } from '@/data/company'
import { Container } from '@/components/ui'

const footerColumns = [
  {
    title: 'PRODUCT',
    links: [
      { label: 'Home', path: '/' },
      { label: 'Features', path: '/services' },
      { label: 'Pricing', path: '/contact' },
      { label: 'Tools', path: '/products' },
      { label: 'FAQ', path: '/about' },
    ]
  },
  {
    title: 'RESOURCES',
    links: [
      { label: 'Ieyal Desktop', path: '/products' },
      { label: 'Ieyal Mobile App', path: '/products' },
    ]
  },
  {
    title: 'LEGAL',
    links: [
      { label: 'Security', path: '/privacy-policy' },
      { label: 'Privacy policy', path: '/privacy-policy' },
      { label: 'Terms & conditions', path: '/terms-and-conditions' },
      { label: 'Cookies', path: '/privacy-policy' },
    ]
  },
  {
    title: 'COMPANY',
    links: [
      { label: 'About us', path: '/about' },
      { label: 'Contact us', path: '/contact' },
      { label: 'Blog', path: '/about' },
      { label: 'Press', path: '/about' },
    ]
  }
]

const socialItems = [
  {
    label: 'X',
    url: '#',
    icon: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    )
  },
  {
    label: 'Facebook',
    url: '#',
    icon: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
      </svg>
    )
  },
  {
    label: 'LinkedIn',
    url: '#',
    icon: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
      </svg>
    )
  },
  {
    label: 'Instagram',
    url: '#',
    icon: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
      </svg>
    )
  },
  {
    label: 'TikTok',
    url: '#',
    icon: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.52-4.06-1.47-.73-.56-1.32-1.3-1.74-2.12-.04 2.83-.02 5.67-.03 8.5-.11 1.8-.76 3.6-2.03 4.86-1.51 1.55-3.8 2.37-5.96 2.16-2.69-.17-5.22-2.14-5.83-4.83-.73-3.08.73-6.55 3.73-7.58.82-.29 1.69-.4 2.56-.35v4.27c-.88-.13-1.84.14-2.47.81-.72.71-.85 1.86-.39 2.75.46.97 1.59 1.54 2.66 1.41 1.17-.07 2.16-.99 2.37-2.16.14-1.28.08-2.58.11-3.87.02-3.41-.01-6.82-.01-10.23z"/>
      </svg>
    )
  },
  {
    label: 'Reddit',
    url: '#',
    icon: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
        <path d="M24 11.5c0-1.65-1.35-3-3-3-.96 0-1.86.48-2.42 1.24-1.64-1-3.85-1.64-6.29-1.72l1.41-4.53 3.9.85c.03.96.84 1.74 1.82 1.74 1.02 0 1.85-.83 1.85-1.85s-.83-1.85-1.85-1.85c-.88 0-1.62.62-1.8 1.45l-4.38-.97c-.24-.05-.47.1-.53.34L11 8.01c-2.49.07-4.73.7-6.39 1.71C4.05 8.97 3.14 8.5 2.18 8.5c-1.65 0-3 1.35-3 3 0 1.13.63 2.11 1.56 2.63-.08.4-.13.82-.13 1.24 0 3.72 4.37 6.75 9.75 6.75s9.75-3.03 9.75-6.75c0-.42-.05-.84-.13-1.24.94-.52 1.57-1.5 1.57-2.63zm-17 1.5c0-1.02.83-1.85 1.85-1.85s1.85.83 1.85 1.85-.83 1.85-1.85 1.85S7 14.02 7 13zm10 2.25c-1.34 1.34-3.89 1.34-5.24 0-.15-.15-.15-.39 0-.54.15-.15.39-.15.54 0 1.04 1.04 3.12 1.04 4.16 0 .15-.15.39-.15.54 0 .15.15.15.39 0 .54zm-.9-2.25c0-1.02.83-1.85 1.85-1.85s1.85.83 1.85 1.85-.83 1.85-1.85 1.85-1.85-.83-1.85-1.85z"/>
      </svg>
    )
  }
]

export default function Footer() {
  return (
    <footer className="relative border-t border-[#2F215F] bg-gradient-to-b from-[#191535] to-[#100C22] text-[#CBD5E1] overflow-hidden">
      {/* Soft light glow bottom indicator */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(92,67,208,0.08),transparent_70%)] pointer-events-none" />

      {/* Main Links Grid */}
      <Container className="relative grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-12 z-10">
        {/* Brand & Contact details */}
        <div className="lg:col-span-4">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/assets/ieyallogo.png"
              alt="Ieyal Solutions"
              className="h-10 w-auto"
            />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            {company.description}
          </p>
          <ul className="mt-5 space-y-2 text-xs text-slate-400">
            <li>
              <span className="font-semibold text-white">Email: </span>
              <a href={`mailto:${company.email}`} className="transition-colors hover:text-[#C48B5A]">
                {company.email}
              </a>
            </li>
            <li>
              <span className="font-semibold text-white">Phone: </span>
              {company.phone}
            </li>
            <li className="leading-relaxed">
              <span className="font-semibold text-white">Address: </span>
              {company.address}
            </li>
          </ul>
        </div>

        {footerColumns.map((col, idx) => (
          <div key={idx} className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">{col.title}</h4>
            <ul className="mt-5 space-y-3">
              {col.links.map((link, lIdx) => (
                <li key={lIdx}>
                  <Link
                    to={link.path}
                    className="text-xs text-[#CBD5E1] transition-colors hover:text-[#C48B5A]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>

      {/* Bottom Bar */}
      <div className="relative border-t border-[#2F215F]/50 py-8 z-10">
        <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {/* Language Selector */}
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-[#CBD5E1] hover:text-white hover:border-slate-600 transition-colors">
              <Globe size={14} className="text-slate-400" />
              <span>English</span>
              <ChevronDown size={12} className="text-slate-400" />
            </button>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {socialItems.map((social) => {
              return (
                <a
                  key={social.label}
                  href={social.url}
                  aria-label={social.label}
                  className="text-slate-400 hover:text-[#C48B5A] transition-colors duration-300"
                >
                  {social.icon}
                </a>
              )
            })}
          </div>

          {/* Copyright */}
          <div className="text-xs text-slate-500">
            © Ieyal Solutions 2026 ® - Your Enterprise Engineering Partner
          </div>
        </Container>
      </div>
    </footer>
  )
}
