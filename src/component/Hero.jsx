import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { LuArrowLeft, LuArrowRight, LuPause, LuPlay } from 'react-icons/lu'
import { slides } from '../data/content'

const pad = (n) => String(n).padStart(2, '0')

const Hero = () => {
  const [index, setIndex] = useState(0)
  const [seen, setSeen] = useState(() => new Set([0, 1]))
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  const go = (next) => {
    const i = (next + slides.length) % slides.length
    setIndex(i)
    setSeen((prev) => new Set([...prev, i, (i + 1) % slides.length]))
  }

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => go(index + 1), 6000)
    return () => clearTimeout(timer)
  }, [index, playing])

  const slide = slides[index]

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Featured projects">
      <div className="hero-slides">
        {slides.map((s, i) => (
          <div key={s.title} className={`hero-slide ${i === index ? 'is-active' : ''}`} aria-hidden={i !== index}>
            {seen.has(i) && <img src={s.src} alt={s.title} style={{ objectPosition: s.pos }} />}
          </div>
        ))}
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Architecture · Construction · Interiors</p>
          <h1><span>Your vision.</span> <span>Our expertise.</span> <span>A sustainable future.</span></h1>
          <p className="hero-lead">
            An engineering and design firm in Kathmandu, delivering public, commercial and
            residential projects across Nepal.
          </p>
          <div className="actions">
            <Link className="btn btn-accent" to="/projects">
              View our projects <LuArrowRight aria-hidden="true" />
            </Link>
            <Link className="btn btn-ghost" to="/contacts">Contact us</Link>
          </div>
        </div>

        <div className="hero-bar">
          <div className="hero-caption" aria-live={playing ? 'off' : 'polite'}>
            <span className="hero-count">{pad(index + 1)} <em>/ {pad(slides.length)}</em></span>
            <span className="hero-caption-text">
              <small>{slide.sector}</small>
              <strong>{slide.title}</strong>
            </span>
          </div>
          <div className="hero-dots">
            {slides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                className={i === index ? 'is-active' : ''}
                aria-label={`Show ${s.title}`}
                aria-current={i === index}
                onClick={() => go(i)}
              />
            ))}
          </div>
          <div className="hero-controls">
            <button type="button" className="icon-btn" aria-label="Previous project" onClick={() => go(index - 1)}>
              <LuArrowLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
              onClick={() => setPlaying(!playing)}
            >
              {playing ? <LuPause aria-hidden="true" /> : <LuPlay aria-hidden="true" />}
            </button>
            <button type="button" className="icon-btn" aria-label="Next project" onClick={() => go(index + 1)}>
              <LuArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
