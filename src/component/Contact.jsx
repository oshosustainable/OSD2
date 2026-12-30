import { FaWhatsapp } from 'react-icons/fa'
import { LuArrowRight, LuMail, LuMapPin, LuPhone } from 'react-icons/lu'
import { company } from '../data/content'

const details = [
  { icon: LuMapPin, label: 'Office', value: company.address, href: company.mapLink, external: true },
  { icon: LuPhone, label: 'Telephone', value: company.phone, href: company.phoneHref },
  { icon: LuMail, label: 'Email', value: company.email, href: `mailto:${company.email}` },
  { icon: FaWhatsapp, label: 'WhatsApp', value: 'Message us on WhatsApp', href: company.whatsapp, external: true },
]

const Contact = ({ showMap = false }) => (
  <>
    <section className={`section ${showMap ? '' : 'section-tint'}`} id="contact">
      <div className="container contact">
        <div className="contact-panel">
          <p className="eyebrow">Contact us</p>
          <h2>{showMap ? 'Get in touch' : 'Discuss your project with us'}</h2>
          <p>Send us a message or call our office to arrange a consultation.</p>
          <ul className="contact-list">
            {details.map(({ icon: Glyph, label, value, href, external }) => (
              <li key={label}>
                <span className="icon-box"><Glyph aria-hidden="true" /></span>
                <span>
                  <small>{label}</small>
                  <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>{value}</a>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <form className="form contact-form" action={company.formAction} method="POST" target="_blank">
          <h3>Send an enquiry</h3>
          <input type="hidden" name="_subject" value="New enquiry from the OSD2 website" />
          <input type="text" name="_honey" className="honey" tabIndex="-1" autoComplete="off" aria-hidden="true" />
          <div className="form-row">
            <label>First name *
              <input type="text" name="firstname" autoComplete="given-name" required />
            </label>
            <label>Last name *
              <input type="text" name="lastname" autoComplete="family-name" required />
            </label>
          </div>
          <div className="form-row">
            <label>Contact number *
              <input type="tel" name="contact" autoComplete="tel" required />
            </label>
            <label>Email <span className="optional">(optional)</span>
              <input type="email" name="email" autoComplete="email" />
            </label>
          </div>
          <label>Message
            <textarea name="message" rows="5" placeholder="Tell us briefly about your project" />
          </label>
          <button className="btn btn-primary" type="submit">
            Send message <LuArrowRight aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>

    {showMap && (
      <iframe
        className="map"
        title="Map showing the OSD2 office in Banasthali, Kathmandu"
        src={company.mapEmbed}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    )}
  </>
)

export default Contact
