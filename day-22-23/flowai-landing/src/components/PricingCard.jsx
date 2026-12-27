import { ArrowRight, Check } from 'lucide-react'

function formatPrice(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

export default function PricingCard({ plan, billing, onSelectPlan }) {
  const discount = billing === 'yearly' ? plan.annualDiscount : 0
  const pricePerMonth = plan.monthlyPrice * (1 - discount / 100)
  const yearlyTotal = pricePerMonth * 12

  return (
    <article className={plan.popular ? 'pricing-card popular' : 'pricing-card'}>
      {plan.popular && <div className="popular-label">Most popular</div>}
      <h3>{plan.name}</h3>
      <p>{plan.description}</p>
      <div className="price">{formatPrice(pricePerMonth)}<small>/ month</small></div>
      {billing === 'yearly' && plan.monthlyPrice > 0
        ? <p className="billing-note">Billed {formatPrice(yearlyTotal)} yearly</p>
        : <p className="billing-note">{plan.monthlyPrice === 0 ? 'Free forever' : 'Billed monthly'}</p>}
      <button
        className={plan.popular ? 'button price-button' : 'button button-outline price-button'}
        type="button"
        onClick={() => onSelectPlan(plan.name, billing)}
      >
        {plan.name === 'Enterprise' ? 'Contact sales' : 'Get started'} <ArrowRight size={16} />
      </button>
      <ul>
        {plan.features.map(feature => <li key={feature}><span><Check size={14} /></span>{feature}</li>)}
      </ul>
    </article>
  )
}
