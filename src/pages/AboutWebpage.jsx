import Companies from '../component/Companies'
import { CallToAction, Icon, PageHeader, SectionHead } from '../component/Shared'
import { img, services } from '../data/content'

const AboutWebpage = () => (
  <>
    <PageHeader
      title="About Us"
      text="Osho Sustainable Designers and Developers Pvt. Ltd."
      image={img('main4.jpg')}
      pos="50% 45%"
    />

    <section className="section">
      <div className="container split split-top">
        <div>
          <p className="eyebrow">Who we are</p>
          <h2>An engineering and design practice based in Kathmandu</h2>
        </div>
        <div>
          <p className="lead">
            Osho Sustainable Designers and Developers Pvt. Ltd. (OSD2) is a premier engineering
            firm based in the vibrant city of Kathmandu, Nepal.
          </p>
          <p>
            At OSD2, we specialize in architectural design, construction, and interior design,
            offering end-to-end solutions that combine innovation, sustainability, and
            functionality. With a proven track record of designing over 1,000 buildings,
            constructing more than 100 buildings, and completing interior designs for over 100
            projects, we are committed to creating spaces that inspire, endure, and make a
            positive impact.
          </p>
        </div>
      </div>
    </section>

    <section className="section director-section">
      <div className="container director">
        <figure className="director-photo">
          <img src={img('ceo.jpg')} alt="Ar. Suresh Paudyal, Director of OSD2" loading="lazy" />
          <figcaption>
            <strong>Ar. Suresh Paudyal</strong>
            <span>Director</span>
          </figcaption>
        </figure>
        <div>
          <p className="eyebrow">Leadership</p>
          <h2>Message from our Director</h2>
          <blockquote>
            <p className="pull">
              “At Osho Sustainable, we believe in creating a better world through thoughtful
              design and innovative construction practices.”
            </p>
            <p>
              As a leading company in sustainable architecture and development, we are committed
              to transforming the way buildings are conceived, designed, and constructed.
            </p>
            <p>
              We’re dedicated to creating a better world through innovative and sustainable
              design. Our team of architects, engineers, and builders focuses on eco-friendly
              materials, energy efficiency, and construction practices that minimize
              environmental impact. We work on projects of all sizes, from residential homes to
              commercial buildings, with a commitment to quality and customer satisfaction.
            </p>
          </blockquote>
        </div>
      </div>
    </section>

    <section className="section section-tint" id="services">
      <div className="container">
        <SectionHead
          eyebrow="What we do"
          title="Our expertise and services"
          text="At OSD2, we offer a comprehensive range of services tailored to meet the diverse needs of our clients."
        />
        <div className="expertise">
          {services.map((s) => (
            <article key={s.title}>
              <span className="icon-box"><Icon name={s.icon} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <Companies />
    <CallToAction />
  </>
)

export default AboutWebpage
