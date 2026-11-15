import { site } from '../config/site'

export default function Testimonials() {
  const { testimonials } = site
  return (
    <section className="section">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">{testimonials.eyebrow}</p>
          <h2>{testimonials.title}</h2>
        </header>
        <div className="quotes">
          {testimonials.items.map((t, i) => (
            <blockquote key={t.name} className="quote reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="quote__stars" aria-label="5 estrellas">
                ★★★★★
              </div>
              <p>“{t.text}”</p>
              <footer>
                <strong>{t.name}</strong> · {t.from}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
