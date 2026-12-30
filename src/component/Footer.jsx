import { Link } from 'react-router-dom'
import { LuMail, LuMapPin, LuPhone } from 'react-icons/lu'
import { company, img, navLinks, services } from '../data/content'
import { Socials } from './Shared'

const Footer = () => (
  <footer className="footer">
    <div className="container footer-grid">
      <div className="footer-brand">
        <Link to="/" className="brand">
          <img src={img('logo-sm.jpg')} alt="" width="56" height="56" loading="lazy" />
          <span className="brand-text">
            <strong>OSD2</strong>
            <span>Osho Sustainable Designers<br />&amp; Developers Pvt. Ltd.</span>
          </span>
        </Link>
        <p>Architectural design, construction and interior design services from Kathmandu, Nepal.</p>
        <Socials />
      </div>

      <div>
        <h2>Company</h2>
        <ul>
          {navLinks.map(({ to, label }) => (
            <li key={to}><Link to={to}>{label}</Link></li>
          ))}
        </ul>
      </div>

      <div>
        <h2>Services</h2>
        <ul>
          {[0, 1, 2, 5, 6].map((i) => (
            <li key={i}><Link to="/about#services">{services[i].title}</Link></li>
          ))}
        </ul>
      </div>

      <div>
        <h2>Contact</h2>
        <ul className="footer-contact">
          <li><LuMapPin aria-hidden="true" /><span>{company.address}</span></li>
          <li><LuPhone aria-hidden="true" /><a href={company.phoneHref}>{company.phone}</a></li>
          <li><LuMail aria-hidden="true" /><a href={`mailto:${company.email}`}>{company.email}</a></li>
        </ul>
      </div>
    </div>

    <div className="container footer-bottom">
      <p>&copy; {new Date().getFullYear()} {company.legal} All rights reserved.</p>
      <p>
        Designed by{' '}
        <a href="https://www.linkedin.com/in/satish-mahat-410a11278/" target="_blank" rel="noreferrer">Satish Mahat</a>
      </p>
    </div>
  </footer>
)

export default Footer
