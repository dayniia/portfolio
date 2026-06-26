import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
    FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPython,
    FaDocker, FaGitAlt, FaFigma, FaAws, FaDatabase,
} from 'react-icons/fa'
import {
    SiTypescript, SiNextdotjs, SiTailwindcss, SiMongodb,
    SiPostgresql, SiVercel, SiFirebase,
} from 'react-icons/si'

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}
const stagger = {
    visible: { transition: { staggerChildren: 0.05 } },
}

const techStack = [
    { name: 'HTML', icon: FaHtml5, color: '#E34F26' },
    { name: 'CSS', icon: FaCss3Alt, color: '#1572B6' },
    { name: 'JavaScript', icon: FaJs, color: '#F7DF1E' },
    { name: 'React', icon: FaReact, color: '#61DAFB' },
    { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
    { name: 'Node.js', icon: FaNodeJs, color: '#339933' },
    { name: 'Python', icon: FaPython, color: '#3776AB' },
    { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
    { name: 'Docker', icon: FaDocker, color: '#2496ED' },
    { name: 'Git', icon: FaGitAlt, color: '#F05032' },
    { name: 'Figma', icon: FaFigma, color: '#F24E1E' },
    { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
    { name: 'Vercel', icon: SiVercel, color: '#FFFFFF' },
    { name: 'AWS', icon: FaAws, color: '#FF9900' },
]

export default function TechStack() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section id="stack" className="py-28 px-6">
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
                        Tech Stack
                    </motion.p>
                    <motion.div className="divider mb-10" variants={fadeUp} />

                    <motion.h2
                        variants={fadeUp}
                        className="font-display text-3xl md:text-4xl text-text-cream font-semibold mb-4"
                    >
                        Tools I{' '}
                        <span className="gradient-text">work with</span>
                    </motion.h2>
                    <motion.p
                        variants={fadeUp}
                        className="text-text-muted text-base mb-14 max-w-xl"
                    >
                        A practical stack I use to build APIs, data models, real-time
                        features, and user interfaces end to end.
                    </motion.p>

                    <motion.div
                        variants={stagger}
                        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3"
                    >
                        {techStack.map((tech) => (
                            <motion.div
                                key={tech.name}
                                variants={fadeUp}
                                className="card p-4 flex flex-col items-center gap-2.5 group cursor-default"
                            >
                                <tech.icon
                                    size={26}
                                    style={{ color: tech.color }}
                                    className="opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"
                                />
                                <span className="text-text-muted text-xs font-medium group-hover:text-text-warm transition-colors duration-300 text-center">
                                    {tech.name}
                                </span>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}
