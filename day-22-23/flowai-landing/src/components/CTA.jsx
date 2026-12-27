import { ArrowRight, Sparkles } from 'lucide-react'

export default function CTA({ onStartTrial }) {
  return (
    <section className="cta-section" id="cta">
      <div className="container cta-inner">
        <div>
          <span className="eyebrow"><Sparkles size={15} /> START YOUR FREE TRIAL</span>
          <h2>Ready to Transform<br />Your Workflow?</h2>
          <p>Join thousands of teams doing their best work with FlowAI.</p>
        </div>
        <div className="cta-actions">
          <button className="button button-light" type="button" onClick={onStartTrial}>Get Started Free <ArrowRight size={18} /></button>
          <small>No credit card required · Set up in minutes</small>
        </div>
      </div>
    </section>
  )
}
