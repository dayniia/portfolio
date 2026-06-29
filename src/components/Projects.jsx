import useReveal from '../hooks/useReveal'
import SectionEyebrow from './SectionEyebrow'
import campusSyncImg from '../assets/CampusSync.png'
import sideQuestImg from '../assets/sideQuest.jpg'
import focusLogImg from '../assets/focuslog.png'

const projects = [
  {
    number: 'i.',
    name: 'CampusSync',
    description:
      'MERN platform combining lost & found, a student marketplace, AI study notes, and a voice-powered interview coach with speech recognition and synthesis.',
    tech: ['React', 'Node.js', 'Socket.io', 'Redis', 'Gemini API', 'JWT'],
    image: campusSyncImg,
    github: 'https://github.com/dayniia/CampusSync',
    live: 'https://campus-sync-frontend-khaki.vercel.app/',
  },
  {
    number: 'ii.',
    name: 'SideQuest',
    description:
      'Reflective journaling app for logging small everyday moments and spotting patterns over time. Fast capture, clean filtering, structured component model.',
    tech: ['React', 'TypeScript', 'Node.js'],
    image: sideQuestImg,
    github: 'https://github.com/dayniia/SideQuest',
    live: 'https://side-quest-delta.vercel.app/',
  },
  {
    number: 'iii.',
    name: 'FocusLog',
    description:
      'Self-directed learning tracker. Organise courses, log study sessions, track streaks.',
    tech: ['React', 'TypeScript', 'Tailwind'],
    image: focusLogImg,
    github: 'https://github.com/dayniia/focuslog',
    live: 'https://focuslog-v.vercel.app/',
  },
]

const staggerClass = ['', 'delay-80', 'delay-160']

export default function Projects() {
  const { ref, isVisible } = useReveal()
  const visible = isVisible ? 'is-visible' : ''

  return (
    <section id="work" className="section-block border-b border-border">
      <div ref={ref} className="section-shell">
        <div className={`reveal ${visible}`}>
          <SectionEyebrow>Selected work</SectionEyebrow>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.name}
              className={`project-card reveal ${visible} ${staggerClass[index]} flex flex-col overflow-hidden rounded-md border border-border bg-bg2`}
            >
              <div className="h-36 overflow-hidden bg-bg3 sm:h-40">
                <img
                  src={project.image}
                  alt={`${project.name} preview`}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="flex flex-1 flex-col p-4">
                <p className="font-display text-base font-bold tracking-[-0.01em] text-ink">
                  {project.name}
                </p>
                <p className="mt-2 flex-1 text-[15px] font-light leading-relaxed text-ink2">
                  {project.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm border border-border bg-bg px-2 py-0.5 font-mono text-[11px] tracking-[0.03em] text-ink3"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-col gap-1.5">
                  <a
                    href={project.github}
                    className="font-mono text-[12px] text-ink3 transition-colors hover:text-copper2"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub →
                  </a>
                  <a
                    href={project.live}
                    className="font-mono text-[12px] text-ink3 transition-colors hover:text-copper2"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
