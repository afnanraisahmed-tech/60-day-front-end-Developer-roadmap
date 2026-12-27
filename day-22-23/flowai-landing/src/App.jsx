import { useCallback, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedCompanies from './components/TrustedCompanies'
import WorkflowPlayground from './components/WorkflowPlayground'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import DashboardPreview from './components/DashboardPreview'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import Reveal from './components/Reveal'
import TrialModal from './components/TrialModal'
import DemoModal from './components/DemoModal'

function App() {
  const [activeModal, setActiveModal] = useState(null)
  const [selectedPlan, setSelectedPlan] = useState('Professional')
  const [selectedBilling, setSelectedBilling] = useState('monthly')

  const openTrial = useCallback((planName = 'Professional', billing = 'monthly') => {
    setSelectedPlan(planName)
    setSelectedBilling(billing)
    setActiveModal('trial')
  }, [])
  const openDemo = useCallback(() => setActiveModal('demo'), [])
  const closeModal = useCallback(() => setActiveModal(null), [])

  return (
    <div id="top">
      <Navbar onStartTrial={() => openTrial()} />
      <main>
        <Reveal><Hero onStartTrial={() => openTrial()} onWatchDemo={openDemo} /></Reveal>
        <Reveal><WorkflowPlayground /></Reveal>
        <Reveal><TrustedCompanies /></Reveal>
        <Reveal><Features /></Reveal>
        <Reveal><HowItWorks /></Reveal>
        <Reveal><DashboardPreview /></Reveal>
        <Reveal><Testimonials /></Reveal>
        <Reveal><Pricing onSelectPlan={openTrial} /></Reveal>
        <Reveal><FAQ /></Reveal>
        <Reveal><CTA onStartTrial={() => openTrial('Starter')} /></Reveal>
      </main>
      <Footer />
      {activeModal === 'trial' && (
        <TrialModal planName={selectedPlan} billing={selectedBilling} onClose={closeModal} />
      )}
      {activeModal === 'demo' && <DemoModal onClose={closeModal} />}
    </div>
  )
}

export default App
