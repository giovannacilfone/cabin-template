import { Flame, Croissant, Wifi, Bath, Car, PawPrint, BedDouble, Compass, Mountain, Utensils, Tv, Snowflake } from 'lucide-react'
import { site } from '../config/site'

const icons = { flame: Flame, croissant: Croissant, wifi: Wifi, bath: Bath, car: Car, paw: PawPrint, bed: BedDouble, compass: Compass, mountain: Mountain, utensils: Utensils, tv: Tv, snowflake: Snowflake }

export default function Amenities() {
  const { amenities } = site
  return (
    <section className="section">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">{amenities.eyebrow}</p>
          <h2>{amenities.title}</h2>
        </header>
        <div className="amenities">
          {amenities.items.map((a, i) => (
            <div key={a.title} className="amenity reveal" style={{ transitionDelay: `${(i % 4) * 70}ms` }}>
              <span className="amenity__icon" aria-hidden>
                {(() => {
                  const Icon = icons[a.icon] || Mountain
                  return <Icon size={30} strokeWidth={1.5} />
                })()}
              </span>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
