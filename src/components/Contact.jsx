import useReveal from '../hooks/useReveal'

const links = [
  { label: 'GitHub', href: 'https://github.com/dayniia' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dina-fikru' },
  { label: 'Twitter', href: 'https://twitter.com/DynnF4481' },
]

export default function Contact() {
  const { ref, isVisible } = useReveal()
  const visible = isVisible ? 'is-visible' : ''

  return (
    <section id="contact" className="section-block">
      <div ref={ref} className={`section-shell text-center reveal ${visible}`}>
        <p className="text-xs uppercase tracking-[0.22em] text-muted">Let&apos;s talk</p>
        <h2 className="font-display mt-4 text-4xl italic tracking-[-0.04em] text-ink md:text-5xl">
          Let&apos;s build something.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted">
          I&apos;m open to full-time roles and contracts. If you&apos;re working on something
          interesting, reach out — I reply within 24 hours.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm text-muted">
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
    </section>
  )
}
