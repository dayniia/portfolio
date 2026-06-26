import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import sideQuestImg from '../assets/sideQuest.jpg'
import focusLogImg from '../assets/focuslog.png'
import campusSyncImg from '../assets/CampusSync.png'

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
        name: 'CampusSync',
        tagline: 'Real-time campus utility platform.',
        description:
            'A MERN campus platform that combines lost & found, a student marketplace, AI study notes, and AI interview prep. Includes a voice assistant for AI interview practice using speech recognition and synthesis. Backend highlights: Node.js, Express, MongoDB, Socket.io with Redis pub/sub, JWT auth with Redis-cached sessions, and Gemini API streaming. Deployed to Vercel.',
        tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Redis', 'JWT', 'Gemini API', 'Speech APIs'],
        github: 'https://github.com/dayniia/CampusSync',
        live: 'https://campus-sync-frontend-khaki.vercel.app/',
        accent: '#60a5fa',
        accentBg: 'rgba(96,165,250,0.08)',
        image: campusSyncImg,
    },
    {
        number: '02',
        name: 'SideQuest',
        tagline: "Track life's quiet, weird moments.",
        description:
            "A reflective journaling app for logging small life moments and spotting patterns over time. Built with React and TypeScript, with a structured component model that keeps capture, review, and filtering fast and maintainable.",
        tech: ['React', 'TypeScript'],
        github: 'https://github.com/dayniia/SideQuest',
        live: 'https://side-quest-delta.vercel.app/',
        accent: '#a78bfa',
        accentBg: 'rgba(167,139,250,0.06)',
        image: sideQuestImg,
    },
    {
        number: '03',
        name: 'FocusLog',
        tagline: 'Self-directed learning tracker.',
        description:
            'A self-directed learning tracker for organizing courses, logging study sessions, and tracking streaks. Built with React, TypeScript, and Tailwind CSS, with data flows shaped for clean dashboard reporting and easy persistence.',
        tech: ['React', 'TypeScript', 'Tailwind CSS'],
        github: 'https://github.com/dayniia/focuslog',
        live: 'https://focuslog-v.vercel.app/',
        accent: '#a78bfa',
        accentBg: 'rgba(167,139,250,0.06)',
        image: focusLogImg,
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
                        Systems I&apos;ve{' '}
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
                                    className="relative w-full overflow-hidden h-52 sm:h-56 md:h-64 lg:h-72"
                                    style={{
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
                                                        : project.name === 'CampusSync'
                                                            ? 'object-contain p-8 bg-[#07111f]'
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
