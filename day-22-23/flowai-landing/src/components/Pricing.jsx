import { useState } from 'react'
import { plans } from '../data/landingData'
import PricingCard from './PricingCard'

const billingOptions = ['monthly', 'yearly']

export default function Pricing({ onSelectPlan }) {
  const [billing, setBilling] = useState('monthly')

  function handleBillingKeyDown(event, currentIndex) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const direction = event.key === 'ArrowRight' ? 1 : -1
    const nextIndex = (currentIndex + direction + billingOptions.length) % billingOptions.length
    const nextBilling = billingOptions[nextIndex]
    setBilling(nextBilling)
    document.getElementById(`billing-${nextBilling}`)?.focus()
  }

  return (
    <section className="section pricing" id="pricing">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Simple pricing</span>
          <h2>Choose the plan that fits</h2>
          <p>Start free and scale as your team grows. No hidden fees, no surprises.</p>
        </div>
        <div className="billing-switch" role="radiogroup" aria-label="Billing frequency">
          {billingOptions.map((option, index) => (
            <button
              type="button"
              role="radio"
              id={`billing-${option}`}
              aria-checked={billing === option}
              tabIndex={billing === option ? 0 : -1}
              key={option}
              onClick={() => setBilling(option)}
              onKeyDown={event => handleBillingKeyDown(event, index)}
            >
              {option === 'yearly' ? <>Yearly <span>Save 20%</span></> : 'Monthly'}
            </button>
          ))}
        </div>
        <div className="pricing-grid">
          {plans.map(plan => (
            <PricingCard
              plan={plan}
              billing={billing}
              onSelectPlan={onSelectPlan}
              key={plan.name}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
