import { useState, useEffect } from 'react'
import about from '../data/about'

const links = [
  { label: 'About',      href: '#about'     },
  { label: 'Journey', href: '#journey' },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Skills',     href: '#skills'     },
  { label: 'Contact',    href: '#contact'    },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open,     setOpen]     = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-bg/90 backdrop-blur-md border-b border-border' : ''
      }`}>
        <nav className="max-w-7xl mx-auto px-5 md:px-12 h-14 flex items-center justify-between">
          <a href="#" className="font-serif text-xl text-ink hover:text-rose transition-colors">
            {about.name.split(' ')[0]}
          </a>

          <ul className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href} className="label hover:text-rose transition-colors">{l.label}</a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a
              href={about.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:block label border border-border px-4 py-1.5 hover:border-rose hover:text-rose transition-colors"
            >
              CV ↗
            </a>
            <button
              onClick={() => setOpen(o => !o)}
              className="md:hidden flex flex-col gap-1.5 p-1"
              aria-label="Toggle menu"
            >
              <span className={`block w-5 h-px bg-ink transition-all duration-300 ${open ? 'rotate-45 translate-y-[5px]' : ''}`} />
              <span className={`block w-5 h-px bg-ink transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-px bg-ink transition-all duration-300 ${open ? '-rotate-45 -translate-y-[5px]' : ''}`} />
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 bg-bg/97 backdrop-blur-md flex flex-col items-center justify-center gap-8 md:hidden">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-serif text-4xl text-ink hover:text-rose transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href={about.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="label border border-border px-6 py-2 hover:border-rose hover:text-rose transition-colors mt-4"
          >
            Download CV ↗
          </a>
        </div>
      )}
    </>
  )
}
