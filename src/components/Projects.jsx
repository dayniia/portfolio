import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import sideQuestImg from '../assets/sideQuest.jpg'
import focusLogImg from '../assets/focuslog.png'
import dashboardImg from '../assets/dashboard1.png'

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}
const stagger = {
    visible: { transition: { staggerChildren: 0.18 } },
}

const projects = [
    {
        number: '01',
        name: 'SideQuest',
        tagline: "Track life's quiet, weird moments.",
        description:
            "A way to log life's side quests — random colds, awkward encounters, rejections, or silly late-night Googles — so you can look back, notice patterns, laugh at the chaos, and reflect on your year without pressure.",
        tech: ['React', 'TypeScript'],
        github: 'https://github.com/dayniia/SideQuest',
        live: 'https://side-quest-delta.vercel.app/',
        accent: '#a78bfa',
        accentBg: 'rgba(167,139,250,0.06)',
        image: sideQuestImg,
    },
    {
        number: '02',
        name: 'FocusLog',
        tagline: 'Self-directed learning tracker.',
        description:
            'A personal learning tracker designed to support consistent, self-directed learning. Organize courses and skills, log daily study activity, track progress and streaks, and view insights through a focused dashboard.',
        tech: ['React', 'TypeScript', 'Tailwind CSS'],
        github: 'https://github.com/dayniia/focuslog',
        live: 'https://focuslog-v.vercel.app/',
        accent: '#a78bfa',
        accentBg: 'rgba(167,139,250,0.06)',
        image: focusLogImg,
    },
    {
        number: '03',
        name: 'User Dashboard',
        tagline: 'Modern SaaS admin experience.',
        description:
            'A modern SaaS Admin Dashboard built with a product-driven mindset and clean UI. Features user management, usage analytics, and a polished, dark-themed interface designed for clarity and efficiency.',
        tech: ['React', 'TypeScript', 'Tailwind CSS'],
        github: 'https://github.com/dayniia/dashboard',
        live: 'https://dashboard-two-ebon-98.vercel.app/',
        accent: '#a78bfa',
        accentBg: 'rgba(167,139,250,0.06)',
        image: dashboardImg,
    },
]

export default function Projects() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section id="projects" className="py-28 px-6 bg-bg-secondary/30">
            <div className="max-w-5xl mx-auto" ref={ref}>
                <motion.div
                    variants={stagger}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                >
                    <motion.p
                        variants={fadeUp}
                        className="text-accent-purple text-xs font-semibold tracking-widest uppercase mb-3"
                    >
                        Projects
                    </motion.p>
                    <motion.div className="divider mb-10" variants={fadeUp} />

                    <motion.h2
                        variants={fadeUp}
                        className="font-display text-3xl md:text-4xl text-text-cream font-semibold mb-14"
                    >
                        Things I&apos;ve{' '}
                        <span className="gradient-text">built</span>
                    </motion.h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {projects.map((project) => (
                            <motion.article
                                key={project.name}
                                variants={fadeUp}
                                className="card group relative overflow-hidden flex flex-col"
                                style={{ '--accent-bg': project.accentBg }}
                            >
                                {/* ── Project Image Area (Option B: Larger Previews) ── */}
                                <div
                                    className="relative w-full overflow-hidden"
                                    style={{
                                        height: '260px',
                                        background: `linear-gradient(135deg, ${project.accent}12 0%, ${project.accent}05 100%)`,
                                        borderBottom: `1px solid ${project.accent}18`,
                                    }}
                                >
                                    {project.image ? (
                                        <div className="w-full h-full overflow-hidden relative">
                                            <img
                                                src={project.image}
                                                alt={`${project.name} preview`}
                                                className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                                                    project.name === 'SideQuest' 
                                                        ? 'object-center scale-[140%] translate-y-[-5%]' 
                                                        : 'object-top'
                                                }`}
                                            />
                                            {/* Subtle vignette for depth */}
                                            <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(10,10,14,0.3)] pointer-events-none" />
                                        </div>
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <span
                                                className="text-xs tracking-widest uppercase opacity-30 font-semibold"
                                                style={{ color: project.accent }}
                                            >
                                                Preview
                                            </span>
                                        </div>
                                    )}

                                    {/* Number badge */}
                                    <span
                                        className="absolute top-3 left-4 font-display text-3xl font-semibold opacity-15 leading-none pointer-events-none"
                                        style={{ color: project.accent }}
                                    >
                                        {project.number}
                                    </span>

                                    {/* Links top-right */}
                                    <div className="absolute top-4 right-4 flex items-center gap-3 z-20">
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-2 rounded-full bg-bg-secondary/40 backdrop-blur-md text-text-muted hover:text-accent-purple transition-all duration-300 hover:scale-110 border border-white/5"
                                            aria-label={`${project.name} GitHub`}
                                        >
                                            <FiGithub size={16} />
                                        </a>
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-2 rounded-full bg-bg-secondary/40 backdrop-blur-md text-text-muted hover:text-accent-purple transition-all duration-300 hover:scale-110 border border-white/5"
                                            aria-label={`${project.name} Live`}
                                        >
                                            <FiExternalLink size={16} />
                                        </a>
                                    </div>
                                </div>

                                {/* ── Card body ── */}
                                <div className="p-6 flex flex-col flex-1 relative">
                                    {/* Subtle accent glow on hover */}
                                    <div
                                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                                        style={{ background: project.accentBg }}
                                    />
                                    <div className="relative z-10 flex flex-col flex-1">
                                        <h3
                                            className="text-lg font-semibold text-text-cream mb-1"
                                            style={{ color: project.accent }}
                                        >
                                            {project.name}
                                        </h3>
                                        <p className="text-text-muted/70 text-xs italic mb-4">
                                            {project.tagline}
                                        </p>
                                        <p className="text-text-muted text-sm leading-relaxed mb-6 flex-1">
                                            {project.description}
                                        </p>
                                        {/* Tech pills */}
                                        <div className="flex flex-wrap gap-2 mt-auto">
                                            {project.tech.map((t) => (
                                                <span
                                                    key={t}
                                                    className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md border transition-colors duration-300"
                                                    style={{
                                                        borderColor: `${project.accent}22`,
                                                        color: project.accent,
                                                        background: `${project.accent}08`,
                                                    }}
                                                >
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
