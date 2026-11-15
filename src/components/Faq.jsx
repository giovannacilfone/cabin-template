import { site } from '../config/site'

export default function Faq() {
  const { faq } = site
  return (
    <section className="section">
      <div className="container container--narrow">
        <header className="section__head reveal">
          <p className="eyebrow">{faq.eyebrow}</p>
          <h2>{faq.title}</h2>
        </header>
        <div className="faq reveal">
          {faq.items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
