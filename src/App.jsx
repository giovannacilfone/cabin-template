import { useEffect } from 'react'
import { site } from './config/site'
import useReveal from './hooks/useReveal'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Cabins from './components/Cabins'
import Amenities from './components/Amenities'
import Gallery from './components/Gallery'
import Experiences from './components/Experiences'
import Rates from './components/Rates'
import Testimonials from './components/Testimonials'
import Location from './components/Location'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { ToastProvider } from './components/ui/Toast'

export default function App() {
  const ref = useReveal()

  useEffect(() => {
    const { colors, name, tagline } = site.brand
    const r = document.documentElement.style
    r.setProperty('--bg', colors.bg)
    r.setProperty('--surface', colors.surface)
    r.setProperty('--primary', colors.primary)
    r.setProperty('--accent', colors.accent)
    r.setProperty('--btn', colors.button)
    document.title = `${name} · ${tagline}`
  }, [])

  return (
    <ToastProvider>
    <div ref={ref}>
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Cabins />
        <Amenities />
        <Gallery />
        <Experiences />
        <Rates />
        <Testimonials />
        <Location />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
    </ToastProvider>
  )
}
