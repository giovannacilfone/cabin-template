import { useEffect, useState } from 'react'
import { CalendarCheck, House, Images, MapPin, Tag, TreePine } from 'lucide-react'
import { site } from '../config/site'

const links = [
  ['#refugio', 'Refugio', TreePine],
  ['#cabanas', 'Cabañas', House],
  ['#galeria', 'Galería', Images],
  ['#tarifas', 'Tarifas', Tag],
  ['#ubicacion', 'Ubicación', MapPin],
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled || open ? 'nav--solid' : ''}`}>
      <div className="nav__inner">
        <a href="#top" className="nav__brand">
          {site.brand.name}
        </a>
        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {links.map(([href, label, Icon]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              <Icon className="nav__ico" size={18} strokeWidth={1.6} />
              {label}
            </a>
          ))}
          <a href="#contacto" className="btn btn--small" onClick={() => setOpen(false)}>
            <CalendarCheck size={16} />
            Reservar
          </a>
        </nav>
        <button
          className="nav__toggle"
          aria-label="Menú"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
