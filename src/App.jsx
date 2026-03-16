import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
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
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2500) // 2.5 seconds for a premium feel
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-bg-primary">
      <AnimatePresence mode="wait">
        {loading ? (
          <Loading key="loading" />
        ) : (
          <div key="content" className="overflow-x-hidden w-full relative">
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
        )}
      </AnimatePresence>
    </div>
  )
}
