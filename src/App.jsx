import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import TechStack from './components/TechStack'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Loading from './components/Loading'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    const reveal = () => {
      if (!cancelled) setLoading(false)
    }

    const fallback = window.setTimeout(reveal, 500)
    const fontsReady = document.fonts?.ready ?? Promise.resolve()

    fontsReady.finally(() => {
      window.clearTimeout(fallback)
      window.setTimeout(reveal, 80)
    })

    return () => {
      cancelled = true
      window.clearTimeout(fallback)
    }
  }, [])

  if (loading) {
    return <Loading />
  }

  return (
    <div className="min-h-screen bg-cream text-ink content-fade-in">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <TechStack />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
