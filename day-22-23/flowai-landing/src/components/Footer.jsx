import { BrainCircuit, Github, Linkedin, Twitter } from 'lucide-react'
import { footerColumns, socialLinks } from '../data/landingData'

const socialIcons = { github: Github, linkedin: Linkedin, twitter: Twitter }

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand" href="#top" aria-label="FlowAI home">
              <span className="brand-mark"><BrainCircuit size={19} /></span><span>FlowAI</span>
            </a>
            <p>Your team’s AI-powered workspace to plan smarter, work faster, and achieve more together.</p>
            <div className="social-links" aria-label="Social links">
              {socialLinks.map(link => {
                const Icon = socialIcons[link.icon]
                return (
                  <a href={link.href} key={link.label} aria-label={link.label} target="_blank" rel="noreferrer">
                    <Icon size={17} />
                  </a>
                )
              })}
            </div>
          </div>
          {footerColumns.map(column => (
            <div className="footer-column" key={column.title}>
              <h3>{column.title}</h3>
              {column.links.map(link => <a href={link.href} key={link.label}>{link.label}</a>)}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} FlowAI, Inc. All rights reserved.</span>
          <span>Made for teams that do more.</span>
        </div>
      </div>
    </footer>
  )
}
