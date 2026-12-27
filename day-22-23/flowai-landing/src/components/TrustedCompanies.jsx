import { trustedCompanies } from '../data/landingData'

export default function TrustedCompanies() {
  return (
    <section className="trusted">
      <div className="container">
        <p>Trusted by innovative teams worldwide.</p>
        <div className="company-list">
          {trustedCompanies.map(company => <span className="company" key={company}>{company}</span>)}
        </div>
      </div>
    </section>
  )
}
