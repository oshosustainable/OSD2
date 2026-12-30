import { LuCheck } from 'react-icons/lu'
import { img } from '../data/content'
import { ArrowLink } from './Shared'

const points = [
  'Architects, engineers and builders in one team',
  'End-to-end delivery from concept to completion',
  'Compliance with local building codes and standards',
  'Energy-efficient, sustainable design practice',
]

const About = () => (
  <section className="section">
    <div className="container split">
      <div className="about-media">
        <img className="about-media-main" src={img('galary1.jpg')} alt="The OSD2 team presenting a project" loading="lazy" />
        <img className="about-media-sub" src={img('galary4.jpg')} alt="Construction work in progress on site" loading="lazy" />
      </div>
      <div>
        <p className="eyebrow">About the firm</p>
        <h2>Osho Sustainable Designers and Developers</h2>
        <p className="lead">
          Crafting visionary designs, our design and development firm blends creativity and
          precision to shape extraordinary spaces.
        </p>
        <p>
          With a passion for innovation, we transform concepts into functional and awe-inspiring
          environments. We are committed to creating a sustainable, beautiful, and harmonious
          world through architecture and design.
        </p>
        <ul className="checklist">
          {points.map((p) => (
            <li key={p}><LuCheck aria-hidden="true" /> {p}</li>
          ))}
        </ul>
        <ArrowLink to="/about">More about OSD2</ArrowLink>
      </div>
    </div>
  </section>
)

export default About
