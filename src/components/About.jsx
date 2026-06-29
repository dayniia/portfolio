import useReveal from '../hooks/useReveal'
import SectionEyebrow from './SectionEyebrow'



export default function About() {
  const { ref, isVisible } = useReveal()
  const visible = isVisible ? 'is-visible' : ''

  return (
    <section id="about" className="section-block border-b border-border">
      <div ref={ref} className="section-shell">
        <div className={`reveal ${visible}`}>
          <SectionEyebrow>About</SectionEyebrow>
        </div>

        <div className="max-w-2xl">
          <div className={`reveal ${visible}`}>
            <p className="mt-4 text-[15px] font-light leading-relaxed text-ink2">
              I'm Dina — a full-stack developer who likes building reliable products from the database up. With experience across frontend, backend architecture, and real-time features, I enjoy shipping applications that are practical, scalable, and easy to maintain.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#work" className="btn-dark">
                See my work →
              </a>
              <a href="#contact" className="btn-out">
                Get in touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
