import { useState, useEffect } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { PERSON } from '../data'

const NAV_LINKS = [
  { label: 'About',      href: '#about'      },
  { label: 'Skills',     href: '#skills'     },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Experience', href: '#experience' },
  { label: 'Teaching',   href: '#teaching'   },
  { label: 'Contact',    href: '#contact'    },
]

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)
  const [isDark,     setIsDark]     = useState(true)

  // Sync theme state on mount
  useEffect(() => {
    setIsDark(!document.documentElement.classList.contains('light'))
  }, [])

  // Scroll detection
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const toggleTheme = () => {
    const html = document.documentElement
    if (html.classList.contains('light')) {
      html.classList.remove('light')
      localStorage.setItem('theme', 'dark')
      setIsDark(true)
    } else {
      html.classList.add('light')
      localStorage.setItem('theme', 'light')
      setIsDark(false)
    }
  }

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        padding: scrolled ? '10px 0' : '16px 0',
        background: scrolled ? 'var(--navBg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : 'none',
      }}
    >
      <div className="max-w-5xl mx-auto px-7 flex items-center justify-between gap-4">

        {/* Logo */}
        <a
          href="#hero"
          className="shimmer-text font-display text-xl font-extrabold tracking-tight cursor-pointer"
        >
          {PERSON.initials}
          <span
            className="font-body text-sm ml-1"
            style={{ color: 'var(--txt3)', WebkitTextFillColor: 'var(--txt3)' }}
          >
            .dev
          </span>
        </a>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <a href={link.href} className="nav-link">{link.label}</a>
            </li>
          ))}
        </ul>

        {/* Right controls */}
        <div className="flex items-center gap-2">

          {/* ── THEME TOGGLE BUTTON ── */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark / light mode"
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="theme-btn relative w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden transition-all duration-300 hover:scale-105"
            style={{
              border: '1px solid var(--border2)',
              background: 'var(--card)',
            }}
          >
            {/* Sun icon — visible in dark mode */}
            <Sun
              size={18}
              className="ico-sun absolute transition-all duration-400"
              style={{ color: 'var(--accent2)' }}
            />
            {/* Moon icon — visible in light mode */}
            <Moon
              size={18}
              className="ico-moon absolute transition-all duration-400"
              style={{ color: 'var(--accent)' }}
            />
          </button>

          {/* Hire Me CTA */}
          <a
            href="#contact"
            className="hidden md:inline-flex btn-primary text-xs py-2 px-5"
          >
            Hire Me
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden transition-colors duration-200"
            style={{ color: 'var(--txt2)' }}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{ maxHeight: menuOpen ? '400px' : '0', opacity: menuOpen ? 1 : 0 }}
      >
        <div
          className="px-7 py-5 space-y-3"
          style={{
            background: 'var(--navBg)',
            backdropFilter: 'blur(20px)',
            borderTop: '1px solid var(--border)',
          }}
        >
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block font-mono text-xs uppercase tracking-widest py-1 transition-colors duration-200"
              style={{ color: 'var(--txt2)' }}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className="btn-primary text-xs py-2.5 mt-2 w-full justify-center">
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  )
}
