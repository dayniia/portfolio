import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiTwitter, FiArrowDown } from 'react-icons/fi'

// Floating blurred background orbs
function Orb({ className }) {
    return (
        <div
            className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
        />
    )
}

export default function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
        >
            {/* Background orbs */}
            <Orb className="w-96 h-96 bg-accent-purple/10 -top-32 -left-32 animate-float" />
            <Orb className="w-80 h-80 bg-accent-purple/8 top-1/4 -right-24 animate-float-slow" />
            <Orb className="w-64 h-64 bg-accent-purple/5 bottom-24 left-1/4 animate-float-slower" />

            <div className="relative z-10 text-center max-w-3xl mx-auto">
                {/* Eyebrow */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-accent-lavender text-sm font-medium tracking-widest uppercase mb-6"
                >
                    ✦ &nbsp; Welcome to my portfolio
                </motion.p>

                {/* Name */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className="font-display text-5xl md:text-7xl font-semibold leading-tight mb-4"
                >
                    <span className="text-text-cream">Dina</span>{' '}
                    <span className="gradient-text glow-text">Fikru</span>
                </motion.h1>

                {/* Title */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-text-muted text-lg md:text-xl font-light mb-3"
                >
                    Full-Stack Developer &mdash; Backend &amp; Systems
                </motion.p>

                {/* Tagline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.45 }}
                    className="text-text-muted/70 text-base md:text-lg font-light italic mb-10"
                >
                    I build product surfaces backed by APIs, auth, data models, and real-time systems.
                </motion.p>

                {/* CTA buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="flex flex-wrap items-center justify-center gap-4 mb-12"
                >
                    <a href="#projects" className="btn-primary">
                        View my work
                    </a>
                    <a href="#contact" className="btn-secondary">
                        Get in touch
                    </a>
                </motion.div>

                {/* Social links */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="flex items-center justify-center gap-6"
                >
                    <a
                        href="https://github.com/dayniia"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-text-muted hover:text-accent-purple transition-all duration-300 group"
                    >
                        <FiGithub size={18} className="group-hover:scale-110 transition-transform" />
                        <span className="text-sm">dayniia</span>
                    </a>
                    <span className="w-px h-4 bg-white/10" />
                    <a
                        href="https://www.linkedin.com/in/dina-fikru"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-text-muted hover:text-accent-purple transition-all duration-300 group"
                    >
                        <FiLinkedin size={18} className="group-hover:scale-110 transition-transform" />
                        <span className="text-sm">LinkedIn</span>
                    </a>
                    <span className="w-px h-4 bg-white/10" />
                    <a
                        href="https://twitter.com/DynnF4481"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-text-muted hover:text-accent-purple transition-all duration-300 group"
                    >
                        <FiTwitter size={18} className="group-hover:scale-110 transition-transform" />
                        <span className="text-sm">Twitter</span>
                    </a>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.a
                href="#about"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-text-muted/40 hover:text-accent-lavender transition-colors duration-300 flex flex-col items-center gap-2 group"
            >
                <span className="text-xs tracking-widest uppercase">scroll</span>
                <FiArrowDown size={16} className="animate-bounce" />
            </motion.a>
        </section>
    )
}
