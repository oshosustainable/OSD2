import { useState } from 'react'
import { LuMinus, LuPlus } from 'react-icons/lu'
import { company, faqs } from '../data/content'

const Faqs = () => {
  const [open, setOpen] = useState(0)

  return (
    <section className="section">
      <div className="container faq">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2>Frequently asked questions</h2>
          <p className="section-lead">
            Answers to common questions about working with us. For anything else, call our office
            on <a className="inline-link" href={company.phoneHref}>{company.phone}</a>.
          </p>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div className={`faq-item ${isOpen ? 'is-open' : ''}`} key={f.q}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    {f.q}
                    {isOpen ? <LuMinus aria-hidden="true" /> : <LuPlus aria-hidden="true" />}
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} hidden={!isOpen}>
                  <p>{f.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Faqs
