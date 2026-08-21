import { useEffect, useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Metrics from './components/Metrics.jsx'
import TrackRecord from './components/TrackRecord.jsx'
import Services from './components/Services.jsx'
import Approach from './components/Approach.jsx'
import BuildingNote from './components/BuildingNote.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <>
      <Nav theme={theme} onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} />
      <main>
        <Hero />
        <Metrics />
        <TrackRecord />
        <Services />
        <Approach />
        <BuildingNote />
      </main>
      <Footer />
    </>
  )
}
