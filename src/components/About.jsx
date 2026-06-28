import useReveal from '../hooks/useReveal'

const meta = [
  { label: 'Based in', value: 'Addis Ababa, Ethiopia' },
  { label: 'Stack', value: 'Next.js · Python · MERN · OpenAI' },
  { label: 'Currently', value: 'Open to full-time and contract roles' },
  { label: 'Interests', value: 'AI/ML integration · Data analysis · NPM packages' },
]

export default function About() {
  const { ref, isVisible } = useReveal()
  const visible = isVisible ? 'is-visible' : ''

  return (
    <section id="about" className="section-block border-y border-border">
      <div ref={ref} className="section-shell grid gap-12 md:grid-cols-[1.2fr_0.8fr] md:gap-20">
        <div className={`reveal ${visible}`}>
          <p className="text-xs uppercase tracking-[0.22em] text-muted">About</p>
          <blockquote className="font-display mt-6 text-3xl italic leading-[1.15] tracking-[-0.04em] text-ink md:text-4xl">
            I love the moment a product <em className="not-italic text-muted">clicks</em> for its
            first user.
          </blockquote>
          <p className="mt-8 max-w-xl text-lg leading-8 text-muted">
            I&apos;m Dina. I build full-stack products from scratch — clean APIs, careful data
            models, interfaces that make complex systems feel simple.
          </p>
          <p className="mt-5 max-w-xl leading-8 text-muted">
            I&apos;ve shipped across frontend, backend, and real-time features, and I care most
            about code that&apos;s still maintainable six months after launch.
          </p>
          <p className="mt-5 text-muted">Currently open to full-time roles and contracts.</p>
          <a href="#work" className="text-link mt-8 inline-flex text-sm">
            See my work <span className="arrow-slide">→</span>
          </a>
        </div>

        <div className={`reveal delay-80 ${visible} grid gap-8 self-start pt-1`}>
          {meta.map((item) => (
            <div key={item.label}>
              <p className="text-xs uppercase tracking-[0.22em] text-muted">{item.label}</p>
              <p className="mt-2 text-lg leading-8 text-ink">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
