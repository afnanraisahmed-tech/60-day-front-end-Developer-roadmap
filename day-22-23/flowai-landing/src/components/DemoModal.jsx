import { useState } from 'react'
import { ArrowUpRight, Check, CircleCheck, Gauge, Layers3, Sparkles, Zap } from 'lucide-react'
import { dashboardAutomations, dashboardStats, recentActivities } from '../data/landingData'
import Modal from './Modal'

const demoTabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'automations', label: 'Automations' },
  { id: 'activity', label: 'Activity' },
]

const statIcons = { layers3: Layers3, circleCheck: CircleCheck, gauge: Gauge }

export default function DemoModal({ onClose }) {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <Modal title="Explore the FlowAI workspace" onClose={onClose} className="demo-modal">
      <p className="modal-description" id="modal-description">A quick interactive tour of the tools that keep your team moving.</p>
      <div className="demo-tabs" role="tablist" aria-label="Demo workspace views">
        {demoTabs.map((tab, index) => (
          <button
            type="button"
            role="tab"
            id={`demo-tab-${tab.id}`}
            aria-selected={activeTab === tab.id}
            aria-controls="demo-panel"
            tabIndex={activeTab === tab.id ? 0 : -1}
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            onKeyDown={event => {
              if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
              event.preventDefault()
              const direction = event.key === 'ArrowRight' ? 1 : -1
              const nextIndex = (index + direction + demoTabs.length) % demoTabs.length
              const nextTab = demoTabs[nextIndex]
              setActiveTab(nextTab.id)
              document.getElementById(`demo-tab-${nextTab.id}`)?.focus()
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="demo-panel" role="tabpanel" id="demo-panel" aria-labelledby={`demo-tab-${activeTab}`}>
        {activeTab === 'overview' && (
          <div className="demo-overview">
            <div className="demo-stat-grid">
              {dashboardStats.map(stat => {
                const Icon = statIcons[stat.icon]
                return <div className="demo-stat" key={stat.label}><Icon size={17} /><small>{stat.label}</small><strong>{stat.value}</strong></div>
              })}
            </div>
            <div className="demo-callout"><Sparkles size={18} /><span><strong>Your team is on track</strong><small>FlowAI found no blocked projects this week.</small></span><Check size={17} /></div>
          </div>
        )}
        {activeTab === 'automations' && (
          <div className="demo-automation-list">
            {dashboardAutomations.map(automation => (
              <article className="demo-automation" key={automation.name}>
                <span className={automation.enabled ? 'automation-status enabled' : 'automation-status'}><Zap size={16} /></span>
                <div><strong>{automation.name}</strong><small>{automation.description}</small></div>
                <span className="automation-runs">{automation.enabled ? automation.runs : 'Paused'}</span>
              </article>
            ))}
          </div>
        )}
        {activeTab === 'activity' && (
          <div className="demo-activity-list">
            {recentActivities.map(activity => (
              <article className="demo-activity" key={activity.title}>
                <span className={`activity-avatar ${activity.tone}`}>{activity.initials}</span>
                <div><strong>{activity.title}</strong><small>{activity.detail}</small></div>
                <ArrowUpRight size={16} />
              </article>
            ))}
          </div>
        )}
      </div>
      <p className="demo-disclaimer">Interactive product preview · sample workspace data</p>
    </Modal>
  )
}
