import { useRef, useState } from 'react'
import { LuArrowLeft, LuArrowRight } from 'react-icons/lu'
import { gallery } from '../data/content'
import Lightbox from './Lightbox'
import { SectionHead } from './Shared'

const Gallery = () => {
  const track = useRef(null)
  const [active, setActive] = useState(null)

  const scroll = (dir) => {
    const el = track.current
    el.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: 'smooth' })
  }

  return (
    <section className="section section-tint gallery">
      <div className="container">
        <SectionHead
          eyebrow="Gallery"
          title="From the studio to the site"
          action={
            <div className="gallery-controls">
              <button type="button" className="icon-btn" aria-label="Scroll gallery left" onClick={() => scroll(-1)}>
                <LuArrowLeft aria-hidden="true" />
              </button>
              <button type="button" className="icon-btn" aria-label="Scroll gallery right" onClick={() => scroll(1)}>
                <LuArrowRight aria-hidden="true" />
              </button>
            </div>
          }
        />
      </div>
      <ul className="gallery-track" ref={track}>
        {gallery.map((g, i) => (
          <li key={g.title}>
            <button type="button" onClick={() => setActive(i)} aria-label={g.title}>
              <span className="gallery-media"><img src={g.src} alt={g.title} loading="lazy" /></span>
              <span className="gallery-caption">{g.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox items={gallery} index={active} onChange={setActive} onClose={() => setActive(null)} />
    </section>
  )
}

export default Gallery
