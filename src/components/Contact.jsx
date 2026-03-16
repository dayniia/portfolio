import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FiGithub, FiLinkedin, FiMail, FiSend, FiTwitter } from 'react-icons/fi'
import emailjs from '@emailjs/browser'

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}
const stagger = {
    visible: { transition: { staggerChildren: 0.15 } },
}

const contacts = [
    {
        icon: FiMail,
        label: 'Email',
        value: 'dinaf1198@gmail.com',
        href: 'mailto:dinaf1198@gmail.com',
        color: '#a78bfa',
    },
    {
        icon: FiGithub,
        label: 'GitHub',
        value: 'github.com/dayniia',
        href: 'https://github.com/dayniia',
        color: '#a78bfa',
    },
    {
        icon: FiLinkedin,
        label: 'LinkedIn',
        value: 'linkedin.com/in/dina-fikru',
        href: 'https://www.linkedin.com/in/dina-fikru',
        color: '#a78bfa',
    },
    {
        icon: FiTwitter,
        label: 'Twitter',
        value: '@DynnF4481',
        href: 'https://twitter.com/DynnF4481',
        color: '#a78bfa',
    },
]

export default function Contact() {
    const ref = useRef(null)
    const form = useRef()
    const isInView = useInView(ref, { once: true, margin: '-80px' })
    const [status, setStatus] = useState('idle') // idle, sending, success, error

    const handleSubmit = (e) => {
        e.preventDefault()
        setStatus('sending')

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

        if (!serviceId || serviceId === 'your_service_id') {
            console.error('EmailJS credentials missing. Please update your .env file.')
            setStatus('error')
            setTimeout(() => setStatus('idle'), 5000)
            return
        }

        emailjs
            .sendForm(serviceId, templateId, form.current, {
                publicKey: publicKey,
            })
            .then(
                () => {
                    setStatus('success')
                    form.current.reset()
                    setTimeout(() => setStatus('idle'), 5000)
                },
                (error) => {
                    console.error('FAILED...', error.text)
                    setStatus('error')
                    setTimeout(() => setStatus('idle'), 5000)
                }
            )
    }

    return (
        <section id="contact" className="py-28 px-6 bg-bg-secondary/30 relative overflow-hidden">
            {/* Subtle orb */}
            <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-accent-purple/8 blur-3xl pointer-events-none" />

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
                        Contact
                    </motion.p>
                    <motion.div className="divider mb-10" variants={fadeUp} />

                    <div className="grid md:grid-cols-2 gap-16">
                        {/* Left: text + links */}
                        <div>
                            <motion.h2
                                variants={fadeUp}
                                className="font-display text-3xl md:text-4xl text-text-cream font-semibold mb-5 leading-snug"
                            >
                                Let&apos;s{' '}
                                <span className="gradient-text">get in touch</span>
                            </motion.h2>
                            <motion.p
                                variants={fadeUp}
                                className="text-text-muted leading-relaxed mb-10 text-base"
                            >
                                Whether you have a project in mind, want to collaborate, or
                                just want to say hi — I&apos;d love to hear from you.
                            </motion.p>

                            <motion.div variants={stagger} className="flex flex-col gap-4">
                                {contacts.map((c) => (
                                    <motion.a
                                        key={c.label}
                                        href={c.href}
                                        target={c.href.startsWith('http') ? '_blank' : undefined}
                                        rel="noopener noreferrer"
                                        variants={fadeUp}
                                        className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-bg-card/50 hover:border-white/10 group transition-all duration-300"
                                    >
                                        <c.icon
                                            size={20}
                                            style={{ color: c.color }}
                                            className="opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"
                                        />
                                        <div>
                                            <p className="text-xs text-text-muted uppercase tracking-wider mb-0.5">
                                                {c.label}
                                            </p>
                                            <p className="text-text-warm text-sm group-hover:text-text-cream transition-colors">
                                                {c.value}
                                            </p>
                                        </div>
                                    </motion.a>
                                ))}
                            </motion.div>
                        </div>

                        {/* Right: form */}
                        <motion.div variants={fadeUp}>
                            <form ref={form} onSubmit={handleSubmit} className="flex flex-col gap-4">
                                <div>
                                    <label
                                        htmlFor="user_name"
                                        className="block text-text-muted text-xs uppercase tracking-wider mb-2"
                                    >
                                        Name
                                    </label>
                                    <input
                                        id="user_name"
                                        name="user_name"
                                        type="text"
                                        required
                                        placeholder="Your name"
                                        className="w-full bg-bg-card border border-white/10 rounded-xl px-4 py-3 text-text-warm text-sm placeholder-text-muted/40 focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/30 transition-all duration-300"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="user_email"
                                        className="block text-text-muted text-xs uppercase tracking-wider mb-2"
                                    >
                                        Email
                                    </label>
                                    <input
                                        id="user_email"
                                        name="user_email"
                                        type="email"
                                        required
                                        placeholder="your@email.com"
                                        className="w-full bg-bg-card border border-white/10 rounded-xl px-4 py-3 text-text-warm text-sm placeholder-text-muted/40 focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/30 transition-all duration-300"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="message"
                                        className="block text-text-muted text-xs uppercase tracking-wider mb-2"
                                    >
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        required
                                        placeholder="What's on your mind?"
                                        className="w-full bg-bg-card border border-white/10 rounded-xl px-4 py-3 text-text-warm text-sm placeholder-text-muted/40 focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/30 transition-all duration-300 resize-none"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={status === 'sending'}
                                    className={`btn-primary flex items-center justify-center gap-2 w-full transition-all duration-300 ${
                                        status === 'sending' ? 'opacity-70 cursor-not-allowed' : ''
                                    } ${
                                        status === 'success' ? 'bg-green-500/20 text-green-400 border-green-500/30' : ''
                                    } ${
                                        status === 'error' ? 'bg-red-500/20 text-red-400 border-red-500/30' : ''
                                    }`}
                                >
                                    {status === 'sending' ? (
                                        <span className="flex items-center gap-2">
                                            <div className="w-4 h-4 border-2 border-text-muted border-t-white rounded-full animate-spin" />
                                            Sending...
                                        </span>
                                    ) : status === 'success' ? (
                                        <span>✓ Message sent!</span>
                                    ) : status === 'error' ? (
                                        <span>✕ Error sending</span>
                                    ) : (
                                        <>
                                            <FiSend size={15} />
                                            Send message
                                        </>
                                    )}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
