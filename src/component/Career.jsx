import { LuArrowRight, LuBriefcase } from 'react-icons/lu'
import { company, img } from '../data/content'

const Career = () => (
  <section className="section">
    <div className="container career">
      <div>
        <p className="eyebrow">Join our team</p>
        <h2>Work with OSD2</h2>
        <p className="section-lead">
          Our team brings together architects, engineers and builders working on projects of
          every scale, from private homes to public institutions.
        </p>
        <div className="notice">
          <span className="icon-box"><LuBriefcase aria-hidden="true" /></span>
          <div>
            <h3>No open positions at present</h3>
            <p>We welcome speculative applications. Send us your CV and we will keep it on file for future openings.</p>
          </div>
        </div>
        <img className="career-img" src={img('galary1.jpg')} alt="The OSD2 team in a project meeting" loading="lazy" />
      </div>

      <form
        className="form form-card"
        action={company.formAction}
        method="POST"
        target="_blank"
        encType="multipart/form-data"
      >
        <h3>Submit your CV</h3>
        <input type="hidden" name="_subject" value="New CV submission from the OSD2 website" />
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
          <label>Email *
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label>Contact number *
            <input type="tel" name="contact" autoComplete="tel" required />
          </label>
        </div>
        <label>Area of interest <span className="optional">(optional)</span>
          <input type="text" name="interest" placeholder="e.g. Architecture, Civil engineering" />
        </label>
        <label>CV *
          <input className="file" type="file" name="CV" accept=".pdf,.doc,.docx" required />
          <span className="hint">PDF or Word document</span>
        </label>
        <button className="btn btn-primary" type="submit">
          Submit application <LuArrowRight aria-hidden="true" />
        </button>
      </form>
    </div>
  </section>
)

export default Career
