import { testimonials } from '../data/landingData'
import { useState } from 'react'

function TestimonialAvatar({ name, image }) {
  const [imageFailed, setImageFailed] = useState(false)
  const initials = name.split(/\s+/).map(part => part[0]).join('').slice(0, 2)

  if (imageFailed) {
    return <span className="person-avatar" role="img" aria-label={`${name} initials`}>{initials}</span>
  }

  return <img src={image} alt={name} loading="lazy" onError={() => setImageFailed(true)} />
}

export default function Testimonials() {
  return (
    <section className="section testimonials">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Loved by teams</span>
          <h2>Teams are doing more with FlowAI</h2>
        </div>
        <div className="testimonial-grid">
          {testimonials.map(testimonial => (
            <article className="testimonial" key={testimonial.name}>
              <div className="stars">★★★★★</div>
              <blockquote>“{testimonial.quote}”</blockquote>
              <div className="person">
                <TestimonialAvatar name={testimonial.name} image={testimonial.image} />
                <div><strong>{testimonial.name}</strong><small>{testimonial.role}</small></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
