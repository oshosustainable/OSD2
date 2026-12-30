import { img, reasons } from '../data/content'
import { Icon } from './Shared'

const WhyUs = () => (
  <section className="section section-dark">
    <div className="container why">
      <div>
        <p className="eyebrow">Why choose OSD2</p>
        <h2>Years of experience, solutions with precision.</h2>
        <p className="section-lead">
          Sustainability in every structure, excellence in every design. We work closely with
          each client to deliver buildings that are dependable, efficient and built to last.
        </p>
        <img className="why-img" src={img('galary3.jpg')} alt="Aerial view of a site master plan" loading="lazy" />
      </div>
      <div className="why-grid">
        {reasons.map((r) => (
          <div className="why-item" key={r.title}>
            <span className="icon-box"><Icon name={r.icon} /></span>
            <h3>{r.title}</h3>
            <p>{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default WhyUs
