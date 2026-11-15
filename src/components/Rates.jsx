import { CalendarCheck } from 'lucide-react'
import { site } from '../config/site'

export default function Rates() {
  const { rates } = site
  return (
    <section id="tarifas" className="section section--cream">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">{rates.eyebrow}</p>
          <h2>{rates.title}</h2>
          <p className="lead">{rates.note}</p>
        </header>
        <div className="rates">
          {rates.seasons.map((s, i) => (
            <div
              key={s.name}
              className={`rate reveal ${s.featured ? 'rate--featured' : ''}`}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              {s.featured && <span className="rate__flag">Más pedida</span>}
              <h3>{s.name}</h3>
              <p className="rate__months">{s.months}</p>
              <ul>
                {rates.columns.map((c, j) => (
                  <li key={c}>
                    <span>{c}</span>
                    <strong>{s.prices[j]}</strong>
                  </li>
                ))}
              </ul>
              <a href="#contacto" className={`btn ${s.featured ? '' : 'btn--ghost'}`}>
                <CalendarCheck size={18} />
                Reservar
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
