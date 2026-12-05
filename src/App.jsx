import { useRef } from 'react'
import { MotionConfig } from 'framer-motion'
import { useMotionPreference, usePointerRoot } from './lib/pointer'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import TechnologyConstellation from './components/TechnologyConstellation'
import PatentSection from './components/PatentSection'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  /* one global decision: honour coarse pointers and reduced-motion everywhere */
  useMotionPreference()
  const atmosRef = useRef(null)
  usePointerRoot(atmosRef)

  return (
    /* reducedMotion="user" makes every motion component honour the OS
       setting: transforms snap, only opacity eases — belt to the CSS braces */
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#work">
        Skip to content
      </a>

      {/* fixed atmospheric ground, behind every room */}
      <div className="atmos" ref={atmosRef} aria-hidden="true">
        <div className="atmos__wash" />
        <div className="atmos__grain" />
        <div className="atmos__vignette" />
      </div>

      <Navbar />

      <main>
        <Hero />
        <Projects />
        <Achievements />
        <TechnologyConstellation />
        <PatentSection />
        <About />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  )
}
