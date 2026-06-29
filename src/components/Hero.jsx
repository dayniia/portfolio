import { useEffect, useState } from 'react'
import HeroScene from './HeroScene'

export default function Hero() {
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  const visible = entered ? 'is-visible' : ''

  return (
    <section id="top" className="flex flex-1 flex-col border-b border-border">
      <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-bg2 min-h-[280px] md:h-[min(52vw,420px)] md:flex-none">
        <HeroScene />
        <div className="pointer-events-none absolute inset-x-0 top-[28%] z-[1] flex flex-col items-center text-center md:top-10">
          <h1
            className={`hero-reveal ${visible} font-display text-[clamp(2.8rem,8vw,4.2rem)] font-bold leading-[0.92] tracking-[-0.03em] text-ink`}
          >
            Dina Fikru
            <br />
            <em className="font-normal not-italic text-copper2"></em>
          </h1>
          <p
            className={`hero-reveal delay-100 ${visible} mt-2.5 font-mono text-[15px] uppercase tracking-[0.15em] text-ink3`}
          >
            Full-stack developer
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2.5 border-t border-border bg-bg2 py-3">
        <div className="flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] border-ink3">
          <span className="scroll-dot h-1.5 w-1.5 rounded-full bg-copper2" />
        </div>
        <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink3">
         
        </span>
      </div>
    </section>
  )
}
