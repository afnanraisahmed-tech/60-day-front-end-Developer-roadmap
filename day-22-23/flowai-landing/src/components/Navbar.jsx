import { useEffect, useRef, useState } from 'react'
import { ArrowRight, BrainCircuit, Menu, X } from 'lucide-react'
import { navLinks } from '../data/landingData'

export default function Navbar({ onStartTrial }) {
  const [open, setOpen] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a className="brand" href="#top" aria-label="FlowAI home">
          <span className="brand-mark"><BrainCircuit size={19} strokeWidth={2.3} /></span>
          <span>FlowAI</span>
        </a>
        <button
          className="menu-button"
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          ref={menuButtonRef}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={open ? 'nav-panel open' : 'nav-panel'}>
          <nav className="nav-links" id="primary-navigation" aria-label="Main navigation">
            {navLinks.map(link => (
              <a href={link.href} key={link.label} onClick={() => setOpen(false)}>{link.label}</a>
            ))}
          </nav>
          <div className="nav-actions">
            <a className="login" href="#pricing" onClick={() => setOpen(false)}>Log in</a>
            <button className="button button-small" type="button" onClick={() => { setOpen(false); onStartTrial() }}>
              Get Started <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
