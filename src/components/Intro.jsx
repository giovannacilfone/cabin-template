import { site } from '../config/site'

export default function Intro() {
  const { intro } = site
  return (
    <section id="refugio" className="section intro">
      <div className="container intro__grid">
        <div className="reveal">
          <p className="eyebrow">{intro.eyebrow}</p>
          <h2>{intro.title}</h2>
          {intro.paragraphs.map((p) => (
            <p key={p} className="lead">
              {p}
            </p>
          ))}
          <dl className="stats">
            {intro.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="intro__media reveal">
          <img src={intro.image} alt="Interior de la cabaña" loading="lazy" />
        </div>
      </div>
    </section>
  )
}
