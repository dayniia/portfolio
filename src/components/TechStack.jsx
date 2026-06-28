import useReveal from '../hooks/useReveal'

const stacks = [
  { label: 'Frontend', value: 'HTML · CSS · JavaScript · React · TypeScript · Next.js · Tailwind CSS' },
  { label: 'Backend', value: 'Node.js · Python · Express' },
  { label: 'Data', value: 'MongoDB · PostgreSQL · Firebase' },
  { label: 'Infrastructure', value: 'Docker · Vercel · AWS · Git' },
  { label: 'Design', value: 'Figma' },
]

export default function TechStack() {
  const { ref, isVisible } = useReveal()
  const visible = isVisible ? 'is-visible' : ''

  return (
    <section className="section-block border-y border-border">
      <div ref={ref} className={`section-shell reveal ${visible}`}>
        <p className="text-xs uppercase tracking-[0.22em] text-muted">Stack</p>
        <h2 className="font-display mt-4 text-4xl italic tracking-[-0.04em] text-ink md:text-5xl">
          Tools I reach for
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-[9rem_1fr] md:gap-x-12 md:gap-y-10">
          {stacks.map((stack) => (
            <div key={stack.label} className="contents">
              <p className="text-xs uppercase tracking-[0.22em] text-muted">{stack.label}</p>
              <p className="text-lg leading-8 text-ink">{stack.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
