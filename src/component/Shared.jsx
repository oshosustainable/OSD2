import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'
import {
  LuArrowRight, LuCalculator, LuClipboardCheck, LuClock, LuCompass, LuHardHat,
  LuLeaf, LuMessagesSquare, LuMountain, LuPencilRuler, LuSofa, LuSprout,
} from 'react-icons/lu'
import { company, socials } from '../data/content'

const icons = {
  build: LuHardHat,
  supervise: LuClipboardCheck,
  interior: LuSofa,
  interiorSupervise: LuPencilRuler,
  green: LuLeaf,
  vastu: LuCompass,
  valuation: LuCalculator,
  survey: LuMountain,
  leaf: LuLeaf,
  support: LuMessagesSquare,
  eco: LuSprout,
  time: LuClock,
}

const socialIcons = {
  linkedin: FaLinkedinIn,
  whatsapp: FaWhatsapp,
  facebook: FaFacebookF,
  instagram: FaInstagram,
}

export const Icon = ({ name }) => {
  const Glyph = icons[name]
  return <Glyph aria-hidden="true" />
}

export const Socials = () => (
  <ul className="socials">
    {socials.map(({ id, label, href }) => {
      const Glyph = socialIcons[id]
      return (
        <li key={id}>
          <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
            <Glyph aria-hidden="true" />
          </a>
        </li>
      )
    })}
  </ul>
)

export const SectionHead = ({ eyebrow, title, text, action }) => (
  <div className="section-head">
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p className="section-lead">{text}</p>}
    </div>
    {action}
  </div>
)

export const ArrowLink = ({ to, children }) => (
  <Link className="arrow-link" to={to}>
    {children} <LuArrowRight aria-hidden="true" />
  </Link>
)

export const PageHeader = ({ title, text, image, pos }) => (
  <section className="page-header">
    {image && <img src={image} alt="" style={{ objectPosition: pos }} />}
    <div className="container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </div>
  </section>
)

export const CallToAction = () => (
  <section className="cta">
    <div className="container cta-inner">
      <div>
        <p className="eyebrow">Work with us</p>
        <h2>Planning a project? Speak with our team.</h2>
        <p>Tell us about your requirements and we will arrange a consultation.</p>
      </div>
      <div className="actions">
        <Link className="btn btn-light" to="/contacts">
          Request a consultation <LuArrowRight aria-hidden="true" />
        </Link>
        <a className="btn btn-ghost" href={company.phoneHref}>{company.phone}</a>
      </div>
    </div>
  </section>
)
