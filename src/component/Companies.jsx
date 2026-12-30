import { clients } from '../data/content'

const Companies = () => (
  <section className="section clients">
    <div className="container">
      <ul className="clients-grid">
        <li className="clients-head">
          <p className="eyebrow">Our clients</p>
          <h2>Trusted by leading institutions</h2>
        </li>
        {clients.map((c) => (
          <li key={c.name}>
            <img src={c.src} alt={c.name} title={c.name} width="300" height="120" loading="lazy" />
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export default Companies
