import { site } from '../config/site'

export default function Cabins() {
  const { cabins, contact } = site
  return (
    <section id="cabanas" className="section section--cream">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">{cabins.eyebrow}</p>
          <h2>{cabins.title}</h2>
        </header>
        <div className="cabins">
          {cabins.items.map((c, i) => (
            <article key={c.name} className="cabin reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="cabin__img">
                <img src={c.image} alt={c.name} loading="lazy" />
                <span className="cabin__pill">hasta {c.guests} personas</span>
              </div>
              <div className="cabin__body">
                <h3>{c.name}</h3>
                <p className="cabin__meta">
                  {c.beds} · {c.size}
                </p>
                <p>{c.desc}</p>
                <ul className="tags">
                  {c.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <a
                  className="link"
                  target="_blank"
                  rel="noreferrer"
                  href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
                    `Hola! Me interesa la ${c.name}. ¿Tienen disponibilidad?`
                  )}`}
                >
                  Consultar por esta cabaña →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
