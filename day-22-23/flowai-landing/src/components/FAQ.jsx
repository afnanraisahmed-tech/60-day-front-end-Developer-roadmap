import { useState } from 'react'
import { faqs } from '../data/landingData'

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section className="section faq" id="faq">
      <div className="container faq-layout">
        <div className="faq-copy">
          <span className="eyebrow">FAQ</span>
          <h2>Questions?<br />We’ve got answers.</h2>
          <p>Can’t find what you’re looking for? <a href="mailto:hello@flowai.com">Talk to our team</a></p>
        </div>
        <div className="accordion">
          {faqs.map((faq, index) => (
            <div className={open === index ? 'faq-item open' : 'faq-item'} key={faq.question}>
              <button
                type="button"
                onClick={() => setOpen(open === index ? -1 : index)}
                aria-expanded={open === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span>{faq.question}</span>
                <span className="faq-toggle" aria-hidden="true">{open === index ? '−' : '+'}</span>
              </button>
              <div className={open === index ? 'faq-answer open' : 'faq-answer'} id={`faq-answer-${index}`} aria-hidden={open !== index}>
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
