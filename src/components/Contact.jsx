import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import useReveal from '../hooks/useReveal'
import SectionEyebrow from './SectionEyebrow'

const links = [
  { label: 'GitHub', href: 'https://github.com/dayniia' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dina-fikru' },
  { label: 'Twitter', href: 'https://twitter.com/DynnF4481' },
]

export default function Contact() {
  const { ref, isVisible } = useReveal()
  const visible = isVisible ? 'is-visible' : ''
  const form = useRef()
  const [status, setStatus] = useState('')

  const sendEmail = (e) => {
    e.preventDefault()
    setStatus('Sending...')

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setStatus('Message sent successfully!')
          form.current.reset()
        },
        (error) => {
          setStatus('Failed to send message.')
          console.error('FAILED...', error.text)
        }
      )
  }

  return (
    <section id="contact" className="section-block">
      <div ref={ref} className="section-shell">
        <div className={`reveal ${visible}`}>
          <SectionEyebrow>Contact</SectionEyebrow>
        </div>

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div className={`reveal ${visible}`}>
            <h2 className="font-display text-[clamp(2rem,5vw,2.4rem)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
              Got a project
              <br />
              in <em className="font-normal not-italic text-copper2">mind?</em>
            </h2>
            <p className="mt-3 text-[15px] font-light leading-relaxed text-ink2">
              Open to work and contracts. I reply within 24 hours.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-base text-ink3">
              <a className="nav-link" href="mailto:dinaf1198@gmail.com">
                Email
              </a>
              {links.map((link) => (
                <span key={link.label} className="flex items-center gap-4">
                  <span aria-hidden="true">·</span>
                  <a className="nav-link" href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                </span>
              ))}
            </div>
          </div>

          <div className={`reveal delay-80 ${visible}`}>
            <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-4">
              <div>
                <label htmlFor="name" className="mb-1 block text-[15px] text-ink2">Name</label>
                <input
                  type="text"
                  name="user_name"
                  id="name"
                  required
                  placeholder="Your name"
                  className="w-full rounded-md border border-border bg-transparent px-3 py-2 text-[15px] text-ink outline-none transition-colors focus:border-sage"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-[15px] text-ink2">Email</label>
                <input
                  type="email"
                  name="user_email"
                  id="email"
                  required
                  placeholder="your@email.com"
                  className="w-full rounded-md border border-border bg-transparent px-3 py-2 text-[15px] text-ink outline-none transition-colors focus:border-sage"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1 block text-[15px] text-ink2">Message</label>
                <textarea
                  name="message"
                  id="message"
                  required
                  rows="4"
                  placeholder="What's on your mind?"
                  className="w-full resize-none rounded-md border border-border bg-transparent px-3 py-2 text-[15px] text-ink outline-none transition-colors focus:border-sage"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={status === 'Sending...'}
                className="btn-dark w-fit"
              >
                {status === 'Sending...' ? 'Sending...' : 'Send message'}
              </button>
              {status && status !== 'Sending...' && (
                <p className={`mt-2 text-[15px] ${status.includes('successfully') ? 'text-sage' : 'text-copper2'}`}>
                  {status}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
