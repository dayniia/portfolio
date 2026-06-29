import useReveal from '../hooks/useReveal'
import SectionEyebrow from './SectionEyebrow'

const stacks = [
  { label: '// frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { label: '// backend', items: ['Node.js', 'Express', 'Python', 'Socket.io'] },
  { label: '// data', items: ['MongoDB', 'PostgreSQL', 'Redis', 'Firebase'] },
  { label: '// infra', items: ['Docker', 'Vercel', 'AWS', 'Git'] },
]

export default function TechStack() {
  const { ref, isVisible } = useReveal()
  const visible = isVisible ? 'is-visible' : ''

  return (
    <section id="stack" className="section-block border-b border-border">
      <div ref={ref} className="section-shell">
        <div className={`reveal ${visible}`}>
          <SectionEyebrow>Tools I reach for</SectionEyebrow>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stacks.map((stack) => (
            <div 
              key={stack.label} 
              className={`reveal ${visible} rounded-xl border border-border bg-cream p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md`}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-copper2">
                {stack.label}
              </p>
              <ul className="mt-4 space-y-1 text-[14px] font-medium leading-[2.1] text-ink">
                {stack.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
