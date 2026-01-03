import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/blogs', label: 'Blogs' },
  { to: '/contact', label: 'Contact Us' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const itemClass = ({ isActive }) =>
    `block px-4 py-2 rounded hover:bg-gray-100 md:hover:bg-transparent md:p-0 ${
      isActive ? 'text-brand-700 md:text-brand-600 font-semibold' : 'text-gray-800'
    }`

  return (
    <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container-responsive flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/images/logo/infygifts.png"
            alt="InfyGifts logo"
            className="h-8 w-auto md:h-9"
            onError={(e) => { e.currentTarget.src = '/images/logo/infygifts-logo.jpeg' }}
          />
          <span className="sr-only">InfyGifts</span>
        </Link>

        <button
          className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            l.external ? (
              <a
                key={l.to}
                href={l.to}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-800 hover:text-brand-700"
              >
                {l.label}
              </a>
            ) : (
              <NavLink key={l.to} to={l.to} className={itemClass} end={l.to === '/'}>
                {l.label}
              </NavLink>
            )
          ))}
        </nav>
      </div>

      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="container-responsive py-2">
            {links.map((l) => (
              l.external ? (
                <a
                  key={l.to}
                  href={l.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-4 py-2 rounded text-gray-800 hover:bg-gray-100"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              ) : (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={itemClass}
                  end={l.to === '/'}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </NavLink>
              )
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
