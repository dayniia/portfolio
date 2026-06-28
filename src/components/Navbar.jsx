import { useEffect, useState } from 'react'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled ? 'border-b border-border bg-cream/90 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <nav
        className={`section-shell flex h-16 items-center justify-between page-enter ${
          entered ? 'is-visible' : ''
        }`}
      >
        <a href="#top" className="text-sm font-medium tracking-wide text-ink">
          Dina Fikru
        </a>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 text-sm text-muted md:flex">
          {links.map((link) => (
            <a key={link.href} className="nav-link" href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6 text-sm text-muted md:gap-0">
          <div className="flex items-center gap-5 md:hidden">
            {links.map((link) => (
              <a key={link.href} className="nav-link" href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <span
            className="hidden h-2 w-2 border border-border bg-cream md:inline-block"
            aria-hidden="true"
          />
        </div>
      </nav>
    </header>
  )
}
