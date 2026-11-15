import { Navigation } from 'lucide-react'
import { site } from '../config/site'

export default function Location() {
  const { location, contact } = site
  return (
    <section id="ubicacion" className="section section--cream">
      <div className="container container--narrow">
        <header className="section__head reveal">
          <p className="eyebrow">{location.eyebrow}</p>
          <h2>{location.title}</h2>
          <p className="lead">{contact.address}</p>
        </header>
        <ul className="distances reveal">
          {location.points.map((p) => (
            <li key={p.label}>
              <span>{p.label}</span>
              <strong>{p.value}</strong>
            </li>
          ))}
        </ul>
        <div className="location__cta reveal">
          <a className="btn" target="_blank" rel="noreferrer" href={location.mapsUrl}>
            <Navigation size={18} />
            Ver en Google Maps
          </a>
        </div>
      </div>
    </section>
  )
}
