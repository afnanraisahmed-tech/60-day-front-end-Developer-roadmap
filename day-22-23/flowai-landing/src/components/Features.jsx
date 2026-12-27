import { features } from '../data/landingData'
import FeatureCard from './FeatureCard'

export default function Features() {
  return (
    <section className="section features" id="features">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Everything you need</span>
          <h2>Everything you need to do your best work</h2>
          <p>One intelligent workspace, packed with all the tools your team needs to move faster.</p>
        </div>
        <div className="feature-grid">
          {features.map(feature => <FeatureCard feature={feature} key={feature.title} />)}
        </div>
      </div>
    </section>
  )
}
