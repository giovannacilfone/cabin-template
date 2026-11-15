import { useCallback, useEffect, useState } from 'react'
import { site } from '../config/site'

export default function Gallery() {
  const { gallery } = site
  const items = gallery.items
  const [current, setCurrent] = useState(null)

  const close = useCallback(() => setCurrent(null), [])
  const next = useCallback(() => setCurrent((i) => (i + 1) % items.length), [items.length])
  const prev = useCallback(() => setCurrent((i) => (i - 1 + items.length) % items.length), [items.length])

  useEffect(() => {
    if (current === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [current, close, next, prev])

  return (
    <section id="galeria" className="section section--dark">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow eyebrow--light">{gallery.eyebrow}</p>
          <h2>{gallery.title}</h2>
        </header>
      </div>

      <div className="gallery container--wide">
        {items.map((g, i) => (
          <button
            key={g.src + i}
            className={`gallery__item ${g.size ? `gallery__item--${g.size}` : ''} reveal`}
            onClick={() => setCurrent(i)}
            aria-label={`Ampliar: ${g.alt}`}
          >
            <img src={g.src} alt={g.alt} loading="lazy" />
            <span className="gallery__cap">{g.alt}</span>
          </button>
        ))}
      </div>

      {current !== null && (
        <div className="lightbox" onClick={close} role="dialog" aria-modal="true">
          <button className="lightbox__x" onClick={close} aria-label="Cerrar">
            ×
          </button>
          <button
            className="lightbox__nav lightbox__nav--l"
            onClick={(e) => {
              e.stopPropagation()
              prev()
            }}
            aria-label="Anterior"
          >
            ‹
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={items[current].src} alt={items[current].alt} />
            <figcaption>
              {items[current].alt} · {current + 1}/{items.length}
            </figcaption>
          </figure>
          <button
            className="lightbox__nav lightbox__nav--r"
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
            aria-label="Siguiente"
          >
            ›
          </button>
        </div>
      )}
    </section>
  )
}
