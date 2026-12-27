import { useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  Check,
  CircleCheck,
  Gauge,
  Layers3,
  MoreHorizontal,
  Plus,
  Search,
  Sparkles,
  Workflow,
} from 'lucide-react'
import { dashboardAutomations, dashboardStats, recentActivities, weeklyActivity } from '../data/landingData'

const statIcons = { layers3: Layers3, circleCheck: CircleCheck, gauge: Gauge }
const dashboardTabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'automations', label: 'Automations' },
  { id: 'activity', label: 'Activity' },
]

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <section className="section dashboard-section" id="dashboard">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Your command center</span>
          <h2>Clarity for every project, at a glance.</h2>
          <p>See your team’s progress in real time and keep every moving part on track.</p>
        </div>
        <div className="dashboard-window">
          <div className="window-bar">
            <div className="window-dots"><i /><i /><i /></div>
            <div className="window-address">FlowAI workspace / overview</div>
            <div className="window-avatar">A</div>
          </div>
          <div className="window-body">
            <aside className="window-sidebar">
              <div className="window-logo"><Sparkles size={17} /></div>
              <span className="active"><Layers3 size={17} /></span>
              <span><CircleCheck size={17} /></span>
              <span><Gauge size={17} /></span>
            </aside>
            <div className="window-main">
              <div className="window-head">
                <div><small>TEAM WORKSPACE</small><strong>Good morning, Alex</strong></div>
                <div className="window-controls">
                  <span className="window-control-icon" aria-hidden="true"><Search size={16} /></span>
                  <span className="window-control-icon" aria-hidden="true"><Bell size={16} /></span>
                  <a className="window-add" href="#playground"><Plus size={14} /> New project</a>
                </div>
              </div>
              <div className="dashboard-tabs" role="tablist" aria-label="Dashboard preview views">
                {dashboardTabs.map((tab, index) => (
                  <button
                    type="button"
                    role="tab"
                    id={`dashboard-tab-${tab.id}`}
                    aria-selected={activeTab === tab.id}
                    aria-controls="dashboard-tab-panel"
                    tabIndex={activeTab === tab.id ? 0 : -1}
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={event => {
                      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
                      event.preventDefault()
                      const direction = event.key === 'ArrowRight' ? 1 : -1
                      const nextIndex = (index + direction + dashboardTabs.length) % dashboardTabs.length
                      const nextTab = dashboardTabs[nextIndex]
                      setActiveTab(nextTab.id)
                      document.getElementById(`dashboard-tab-${nextTab.id}`)?.focus()
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="dashboard-tab-panel" role="tabpanel" id="dashboard-tab-panel" aria-labelledby={`dashboard-tab-${activeTab}`}>
                {activeTab === 'overview' && (
                  <>
                    <div className="dashboard-stat-grid">
                      {dashboardStats.map(stat => {
                        const Icon = statIcons[stat.icon]
                        return (
                          <article className="dashboard-stat" key={stat.label}>
                            <div className={`stat-icon ${stat.tone}`}><Icon size={18} /></div>
                            <div className="stat-copy"><span>{stat.label}</span><strong>{stat.value}</strong><small><ArrowUpRight size={12} /> {stat.change} <em>this month</em></small></div>
                            <div className="stat-progress"><span style={{ width: `${stat.progress}%` }} /></div>
                          </article>
                        )
                      })}
                    </div>
                    <div className="dashboard-panels">
                      <article className="dashboard-panel activity-panel">
                        <div className="panel-heading"><div><strong>Weekly activity</strong><small>Tasks completed this week</small></div><span className="panel-select">This week <ArrowDownRight size={13} /></span></div>
                        <div className="weekly-chart">
                          {weeklyActivity.map(day => (
                            <div className="chart-column" key={day.day}>
                              <span className="chart-value" style={{ height: `${day.value}%` }} />
                              <small>{day.day}</small>
                            </div>
                          ))}
                        </div>
                      </article>
                      <RecentActivityPanel />
                    </div>
                  </>
                )}
                {activeTab === 'automations' && (
                  <div className="dashboard-automation-list">
                    {dashboardAutomations.map(automation => (
                      <article className="dashboard-automation" key={automation.name}>
                        <span className={`dashboard-automation-icon${automation.enabled ? ' enabled' : ''}`}><Workflow size={16} /></span>
                        <div><strong>{automation.name}</strong><small>{automation.description}</small></div>
                        <span className={automation.enabled ? 'automation-label enabled' : 'automation-label'}>{automation.enabled ? 'Active' : 'Paused'}</span>
                      </article>
                    ))}
                  </div>
                )}
                {activeTab === 'activity' && <RecentActivityPanel expanded />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function RecentActivityPanel({ expanded = false }) {
  return (
    <article className={`dashboard-panel recent-panel${expanded ? ' expanded' : ''}`}>
      <div className="panel-heading"><div><strong>Recent activities</strong><small>Latest team updates</small></div><span className="panel-more" aria-hidden="true"><MoreHorizontal size={18} /></span></div>
      <div className="activity-list">
        {recentActivities.map(activity => (
          <div className="activity-item" key={activity.title}>
            <span className={`activity-avatar ${activity.tone}`}>{activity.initials}</span>
            <div><strong>{activity.title}</strong><small>{activity.detail}</small></div>
            <Check size={15} className="activity-check" />
          </div>
        ))}
      </div>
    </article>
  )
}
