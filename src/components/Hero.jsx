import { useEffect, useState } from 'react'

export default function Hero() {
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  const visible = entered ? 'is-visible' : ''

  return (
    <section id="top" className="section-shell section-block pt-20 md:pt-28">
      <div className="max-w-3xl">
        <p
          className={`hero-reveal ${visible} flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-muted`}
        >
          <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          Open to work · Full-stack developer
        </p>

        <h1
          className={`hero-reveal delay-100 ${visible} font-display mt-6 text-5xl italic leading-[1.02] tracking-[-0.04em] text-ink md:text-7xl`}
        >
          I build things
          <br />
          from the database <em className="text-muted">up.</em>
        </h1>

        <p
          className={`hero-reveal delay-200 ${visible} mt-8 max-w-2xl text-lg leading-8 text-muted md:text-xl`}
        >
          Full-stack developer working across the MERN stack, Next.js, and Python. I care about the
          moment a product becomes reliable — when the auth holds, the data flows cleanly, and the
          interface makes it feel effortless.
        </p>

        <div className={`hero-reveal delay-300 ${visible} mt-10 flex flex-wrap items-center gap-8`}>
          <a href="#work" className="text-link text-sm">
            See my work <span className="arrow-slide">→</span>
          </a>
          <a href="#contact" className="text-link-muted text-sm">
            Get in touch
          </a>
        </div>

        <div className="mt-20 flex items-center gap-4">
          <span className="h-px w-12 bg-border" aria-hidden="true" />
          <p className="text-xs uppercase tracking-[0.22em] text-muted">Selected work below</p>
        </div>
      </div>
    </section>
  )
}
