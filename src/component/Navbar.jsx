import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { LuMail, LuMapPin, LuMenu, LuPhone, LuX } from 'react-icons/lu'
import { company, img, navLinks } from '../data/content'
import { Socials } from './Shared'

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (to, active) => active || (to === '/' && pathname === '/home')

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <ul className="topbar-info">
            <li><LuMapPin aria-hidden="true" /> {company.address}</li>
            <li><a href={company.phoneHref}><LuPhone aria-hidden="true" /> {company.phone}</a></li>
            <li><a href={`mailto:${company.email}`}><LuMail aria-hidden="true" /> {company.email}</a></li>
          </ul>
          <Socials />
        </div>
      </div>

      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label={`${company.legal}, home`}>
            <img src={img('logo-sm.jpg')} alt="" width="56" height="56" />
            <span className="brand-text">
              <strong>OSD2</strong>
              <span>Osho Sustainable Designers<br />&amp; Developers Pvt. Ltd.</span>
            </span>
          </Link>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <LuX /> : <LuMenu />}
          </button>

          <nav id="primary-nav" className={`nav ${open ? 'is-open' : ''}`} aria-label="Primary">
            <ul>
              {navLinks.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={to === '/'}
                    className={({ isActive: a }) => (isActive(to, a) ? 'active' : undefined)}
                    onClick={() => setOpen(false)}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link className="btn btn-primary" to="/contacts" onClick={() => setOpen(false)}>
              Get a consultation
            </Link>
          </nav>
        </div>
      </header>
    </>
  )
}

export default Navbar
