import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [entered, setEntered] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-bg2">
        <nav
          className={`section-shell flex h-[58px] items-center justify-between page-enter ${
            entered ? 'is-visible' : ''
          }`}
        >
          <div className="flex items-center gap-4">
            <a
              href="#top"
              className="relative z-50 flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-ink font-display text-base font-bold italic text-cream"
              aria-label="Dina Fikru home"
            >
              DF
            </a>
            <div className="hidden items-center gap-6 sm:flex">
              {links.map((link) => (
                <a
                  key={link.href}
                  className="font-mono text-[13px] uppercase tracking-[0.08em] text-ink2 transition-colors hover:text-ink"
                  href={link.href}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="#contact"
              className="hidden h-[34px] w-[34px] items-center justify-center rounded-full border border-border bg-cream text-base text-ink2 transition-colors hover:text-ink sm:flex"
              aria-label="Contact Dina Fikru"
            >
              ✉
            </a>
            
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="relative z-50 flex h-[34px] w-[34px] items-center justify-center rounded-full border border-border bg-cream text-ink2 transition-colors hover:text-ink sm:hidden"
              aria-label="Toggle menu"
            >
              {menuOpen ? <FiX size={16} /> : <FiMenu size={16} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 right-0 top-[58px] z-30 flex flex-col border-b border-border bg-bg2 px-6 py-6 shadow-sm sm:hidden"
            >
              <div className="flex flex-col gap-6">
                {links.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ delay: i * 0.05 }}
                    className="font-display text-2xl tracking-[-0.01em] text-ink"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
