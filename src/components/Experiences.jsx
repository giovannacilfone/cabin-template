import { site } from '../config/site'

export default function Experiences() {
  const { experiences } = site
  return (
    <section className="section">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">{experiences.eyebrow}</p>
          <h2>{experiences.title}</h2>
        </header>
        <div className="seasons">
          {experiences.items.map((e, i) => (
            <article key={e.season} className="season reveal" style={{ transitionDelay: `${i * 100}ms` }}>
              <img src={e.image} alt={e.season} loading="lazy" />
              <div className="season__text">
                <h3>{e.season}</h3>
                <p>{e.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
