import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGithub, FiMenu, FiX } from 'react-icons/fi'

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Stack', href: '#stack' },
    { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-bg-primary/80 backdrop-blur-md border-b border-white/5 shadow-lg' : ''
                }`}
        >
            <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <motion.a
                    href="#home"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="font-display text-lg font-semibold gradient-text"
                >
                    df.
                </motion.a>

                {/* Desktop links */}
                <motion.ul
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="hidden md:flex items-center gap-8"
                >
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                className="text-sm text-text-muted hover:text-text-cream transition-colors duration-300 hover:text-accent-lavender"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </motion.ul>

                {/* GitHub icon */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="hidden md:flex items-center gap-4"
                >
                    <a
                        href="https://github.com/dayniia"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-text-muted hover:text-accent-purple transition-all duration-300 hover:scale-110"
                        aria-label="GitHub"
                    >
                        <FiGithub size={20} />
                    </a>
                </motion.div>

                {/* Mobile menu toggle */}
                <button
                    className="md:hidden text-text-muted hover:text-text-cream transition-colors"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                >
                    {open ? <FiX size={22} /> : <FiMenu size={22} />}
                </button>
            </nav>

            {/* Mobile menu */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="md:hidden fixed inset-x-0 top-[64px] bottom-0 bg-bg-primary/98 backdrop-blur-xl z-40 overflow-y-auto"
                    >
                        <ul className="flex flex-col px-6 py-8 gap-6 items-center text-center">
                            {navLinks.map((link) => (
                                <li key={link.href} className="w-full">
                                    <a
                                        href={link.href}
                                        onClick={() => setOpen(false)}
                                        className="text-lg text-text-muted hover:text-accent-lavender transition-colors duration-300 block py-2 border-b border-white/5"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                            <li className="pt-4">
                                <a
                                    href="https://github.com/dayniia"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 text-text-muted hover:text-accent-purple transition-colors text-lg"
                                >
                                    <FiGithub size={22} /> GitHub
                                </a>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}
