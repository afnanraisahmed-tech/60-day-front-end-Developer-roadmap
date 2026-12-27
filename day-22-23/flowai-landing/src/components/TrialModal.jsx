import { useState } from 'react'
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react'
import { plans } from '../data/landingData'
import Modal from './Modal'

export default function TrialModal({ planName, billing, onClose }) {
  const [status, setStatus] = useState('')
  const plan = plans.find(item => item.name === planName)
  const yearlyPrice = plan
    ? plan.monthlyPrice * 12 * (1 - plan.annualDiscount / 100)
    : 0
  const billingDescription = billing === 'yearly' && plan?.monthlyPrice
    ? `$${yearlyPrice.toFixed(2)} billed yearly`
    : plan?.monthlyPrice
      ? `$${plan.monthlyPrice}/month`
      : 'Free forever'

  function handleSubmit(event) {
    event.preventDefault()
    setStatus('This preview has no signup service connected. Your details were not sent or saved.')
  }

  return (
    <Modal title="Start your FlowAI trial" onClose={onClose} className="trial-modal">
      <p className="modal-description" id="modal-description">Create your workspace and see how FlowAI can help your team work smarter.</p>
      <div className="selected-plan"><Sparkles size={16} /><span><strong>{planName}</strong><small>{billingDescription}</small></span></div>
      <form className="trial-form" onSubmit={handleSubmit}>
        <label htmlFor="trial-name">Full name</label>
        <input id="trial-name" name="name" type="text" autoComplete="name" placeholder="Alex Morgan" required onChange={() => setStatus('')} />
        <label htmlFor="trial-email">Work email</label>
        <input id="trial-email" name="email" type="email" autoComplete="email" placeholder="alex@company.com" required onChange={() => setStatus('')} />
        <button className="button trial-submit" type="submit">Create free account <ArrowRight size={17} /></button>
        <p className="privacy-note"><ShieldCheck size={14} /> This demo does not store or transmit the information you enter.</p>
        {status && <p className="form-status" role="status">{status}</p>}
      </form>
    </Modal>
  )
}
