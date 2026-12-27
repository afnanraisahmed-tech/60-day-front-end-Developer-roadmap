import { steps } from '../data/landingData'
import { Unplug, UserRoundPlus, WandSparkles } from 'lucide-react'

const stepIcons = [UserRoundPlus, Unplug, WandSparkles]

export default function HowItWorks() {
  return (
    <section className="section how" id="about">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">How it works</span>
          <h2>Get started in three simple steps</h2>
        </div>
        <div className="steps">
          {steps.map((step, index) => {
            const Icon = stepIcons[index]
            return (
              <article className="step" key={step.number}>
                <div className="step-icon-wrap"><span className="step-number">{step.number}</span><Icon size={22} /></div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
