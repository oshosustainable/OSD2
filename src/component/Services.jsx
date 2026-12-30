import { Link } from 'react-router-dom'
import { LuArrowRight } from 'react-icons/lu'
import { img } from '../data/content'
import { ArrowLink, SectionHead } from './Shared'

const core = [
  {
    title: 'Design',
    image: img('main5.jpg'),
    text: 'Architectural, interior and master planning services that balance function, context and sustainability.',
    items: ['Design and Supervision', 'Interior Design', 'Green and Sustainable Design'],
  },
  {
    title: 'Construction',
    image: img('galary6.jpg'),
    text: 'Managed construction with quality materials, regular site inspections and strict safety protocols.',
    items: ['Design and Build', 'Interior Design and Build', 'Site Supervision'],
  },
  {
    title: 'Vastu & Advisory',
    text: 'Specialist guidance that grounds every project in sound planning and reliable information.',
    items: ['Vastu Sastra', 'Property Valuation', 'Topographical Survey'],
  },
]

const Compass = () => (
  <svg className="compass" viewBox="0 0 400 300" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1">
      <rect x="110" y="60" width="180" height="180" />
      <path d="M170 60v180M230 60v180M110 120h180M110 180h180" opacity=".6" />
      <circle cx="200" cy="150" r="128" opacity=".5" />
      <circle cx="200" cy="150" r="30" />
      <path d="M200 60v230M60 150h280M110 60l180 180M290 60L110 240" opacity=".35" />
      <path d="M200 96l12 54-12 54-12-54z" fill="currentColor" fillOpacity=".25" />
    </g>
    <text x="200" y="50" textAnchor="middle" fill="currentColor" fontSize="16" fontFamily="inherit">N</text>
  </svg>
)

const Services = () => (
  <section className="section section-tint" id="services">
    <div className="container">
      <SectionHead
        eyebrow="What we do"
        title="Our services"
        text="A complete range of design, construction and advisory services under one roof."
        action={<ArrowLink to="/about#services">All services</ArrowLink>}
      />
      <div className="service-cards">
        {core.map((s, i) => (
          <article className="service-card" key={s.title}>
            <div className="service-media">
              {s.image ? <img src={s.image} alt="" loading="lazy" /> : <Compass />}
            </div>
            <div className="service-body">
              <span className="index">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>
                {s.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <Link className="arrow-link" to="/about#services" aria-label={`Learn more about ${s.title}`}>
                Learn more <LuArrowRight aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default Services
