import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import profileImg from '../assets/anime_profile.png'

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const stagger = {
    visible: { transition: { staggerChildren: 0.13 } },
}

const highlights = [
    { label: 'Modern Web Dev', desc: 'React · Next.js · TypeScript' },
    { label: 'Full-Stack Arch', desc: 'APIs · Databases · Systems' },
    { label: 'UI/UX Design', desc: 'Figma · Interaction Design' },
    { label: 'Performance', desc: 'Optimization · Accessibility' },
]

export default function About() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section id="about" className="py-28 px-6 relative">
            <div className="max-w-5xl mx-auto" ref={ref}>
                <motion.div
                    variants={stagger}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                >
                    {/* Section label */}
                    <motion.p
                        variants={fadeUp}
                        className="text-accent-purple text-xs font-semibold tracking-widest uppercase mb-3"
                    >
                        About
                    </motion.p>

                    <motion.div className="divider mb-8" variants={fadeUp} />

                    {/* Big heading */}
                    <motion.h2
                        variants={fadeUp}
                        className="font-display text-5xl md:text-6xl text-text-cream font-semibold mb-14 leading-tight"
                    >
                        About <span className="gradient-text">Me</span>
                    </motion.h2>

                    {/* Two-column body */}
                    <div className="grid md:grid-cols-2 gap-14 items-start">

                        {/* Left: description */}
                        <motion.div variants={stagger}>
                            <motion.p
                                variants={fadeUp}
                                className="text-text-muted leading-relaxed mb-5 text-base"
                            >
                                I&apos;m Dina — a full-stack developer with a growing focus on
                                frontend and UI/UX design. I&apos;m drawn to creating calm,
                                thoughtful digital experiences, the kind that feel effortless
                                to use but are carefully structured behind the scenes.
                            </motion.p>

                            <motion.p
                                variants={fadeUp}
                                className="text-text-muted leading-relaxed text-base"
                            >
                                With expertise in modern web development, full-stack
                                architecture, and interactive design, I enjoy blending
                                creativity with logic and making sure what users see is just as
                                strong as the systems powering it.
                            </motion.p>

                            <motion.div variants={fadeUp} className="mt-10">
                                <a href="#projects" className="btn-primary">
                                    See my projects
                                </a>
                            </motion.div>
                        </motion.div>

                        {/* Right: avatar + skill cards */}
                        <motion.div variants={stagger} className="flex flex-col items-center gap-6">
                            {/* Avatar */}
                            <motion.div
                                variants={fadeUp}
                                className="rounded-full shrink-0"
                                style={{
                                    width: '160px',
                                    height: '160px',
                                    padding: '3px',
                                    background: 'linear-gradient(135deg, #a78bfa88, #a78bfa22)',
                                }}
                            >
                                <img
                                    src={profileImg}
                                    alt="Dina Fikru"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    className="rounded-full block"
                                />
                            </motion.div>

                            {/* Skill cards grid */}
                            <motion.div
                                variants={stagger}
                                className="grid grid-cols-2 gap-3 w-full"
                            >
                                {highlights.map((item) => (
                                    <motion.div
                                        key={item.label}
                                        variants={fadeUp}
                                        className="card p-4 group"
                                    >
                                        <p className="text-accent-purple text-xs font-semibold tracking-wide uppercase mb-1 group-hover:text-accent-purple transition-colors">
                                            {item.label}
                                        </p>
                                        <p className="text-text-muted text-sm">{item.desc}</p>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>

                    </div>
                </motion.div>
            </div>
        </section>
    )
}
