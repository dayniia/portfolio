import useReveal from '../hooks/useReveal'
import campusSyncImg from '../assets/CampusSync.png'
import sideQuestImg from '../assets/sideQuest.jpg'
import focusLogImg from '../assets/focuslog.png'

const projects = [
  {
    number: '01',
    name: 'CampusSync',
    subtitle: 'A campus platform that actually does a lot.',
    description:
      'MERN stack platform combining lost & found, a student marketplace, AI-generated study notes, and a voice-powered AI interview coach — all in one. Real-time features via Socket.io and Redis. Authentication with JWT.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Redis', 'JWT', 'Gemini API', 'Speech APIs'],
    image: campusSyncImg,
    github: 'https://github.com/dayniia/CampusSync',
    live: 'https://campus-sync-frontend-khaki.vercel.app/',
  },
  {
    number: '02',
    name: 'SideQuest',
    subtitle: 'Journaling app for the small, weird moments.',
    description:
      'A reflective journaling app for logging everyday moments and spotting patterns over time. Fast capture, clean filtering, structured component model that keeps it maintainable as it grows.',
    tech: ['Node.js', 'React', 'TypeScript'],
    image: sideQuestImg,
    github: 'https://github.com/dayniia/SideQuest',
    live: 'https://side-quest-delta.vercel.app/',
  },
  {
    number: '03',
    name: 'FocusLog',
    subtitle: 'Learning tracker for people serious about self-study.',
    description:
      'Organise courses, log study sessions, and track streaks. Built for the kind of person who wants to see their own progress clearly.',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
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
    <section id="work" className="section-block">
      <div ref={ref} className="section-shell">
        <div className={`reveal ${visible}`}>
          <p className="text-xs uppercase tracking-[0.22em] text-muted">Selected work</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.name}
              className={`project-card reveal ${visible} ${staggerClass[index]} overflow-hidden rounded-xl border border-border bg-white`}
            >
              <div className="h-44 overflow-hidden bg-skeleton">
                <img
                  src={project.image}
                  alt={`${project.name} preview`}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="border-t border-border p-6">
                <p className="text-xs uppercase tracking-[0.22em] text-muted">
                  {project.number} — {project.name}
                </p>
                <p className="mt-3 font-display text-lg italic text-muted">{project.subtitle}</p>
                <p className="mt-4 leading-7 text-muted">{project.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-[#f6f2e8] px-3 py-1 text-[0.65rem] uppercase tracking-[0.08em] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-6 text-sm">
                  <a href={project.live} className="text-link" target="_blank" rel="noreferrer">
                    View project <span className="arrow-slide">→</span>
                  </a>
                  <a
                    href={project.github}
                    className="text-link-muted"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub →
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
