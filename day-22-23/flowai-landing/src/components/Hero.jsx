import { ArrowRight, ArrowUpRight, CirclePlay, Sparkles } from 'lucide-react'

const previewActivities = [
  { title: 'Project brief generated', time: 'Just now', icon: Sparkles },
  { title: 'Sprint planning completed', time: '24 min ago', icon: CirclePlay },
  { title: 'Weekly report is ready', time: '1 hour ago', icon: ArrowUpRight },
]

export default function Hero({ onStartTrial, onWatchDemo }) {
  return (
    <section className="hero-section">
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="hero-badge"><Sparkles size={15} /><span>THE AI WORKSPACE BUILT FOR YOU</span></div>
          <h1>Work Smarter.<br />Achieve More <span>with AI.</span></h1>
          <p>Bring your projects, people, and plans together. Let FlowAI handle the busywork so your team can focus on what matters.</p>
          <div className="hero-actions">
            <button className="button" type="button" onClick={onStartTrial}>Start Free Trial <ArrowRight size={18} /></button>
            <button className="text-button" type="button" onClick={onWatchDemo}><CirclePlay size={20} /> Watch Demo</button>
          </div>
          <div className="hero-trust">
            <div><span className="trust-check">✓</span> No credit card required</div>
            <div><span className="trust-check">✓</span> Free 14-day trial</div>
          </div>
        </div>
        <div className="hero-visual" aria-label="FlowAI workspace preview">
          <div className="preview-card">
            <div className="preview-sidebar">
              <div className="mini-brand"><span className="brand-mark"><Sparkles size={15} /></span></div>
              <span className="side-dot active"><Sparkles size={15} /></span>
              <span className="side-dot"><ArrowUpRight size={15} /></span>
              <span className="side-dot"><CirclePlay size={15} /></span>
              <span className="side-dot"><span className="tiny-grid" /></span>
            </div>
            <div className="preview-content">
              <div className="preview-top">
                <div><small>TEAM WORKSPACE</small><strong>Good morning, Alex <span>✦</span></strong></div>
                <div className="preview-avatar">A</div>
              </div>
              <div className="preview-welcome"><span>Here’s what’s happening today.</span><a href="#playground">+ New task</a></div>
              <div className="preview-stats">
                <div><small>Active projects</small><strong>12</strong><em>↗ 18%</em></div>
                <div><small>Tasks completed</small><strong>84</strong><em>↗ 12%</em></div>
                <div><small>Team productivity</small><strong>94%</strong><em>↗ 8%</em></div>
              </div>
              <div className="preview-grid">
                <div className="project-list">
                  <div className="preview-title"><strong>Recent activity</strong><a href="#dashboard">View all</a></div>
                  {previewActivities.map(({ title, time, icon: ActivityIcon }) => (
                    <div className="task-row" key={title}>
                      <span className="task-check"><ActivityIcon size={12} /></span>
                      <div><strong>{title}</strong><small>{time}</small></div>
                    </div>
                  ))}
                </div>
                <div className="activity-card">
                  <div className="preview-title"><strong>Weekly progress</strong></div>
                  <div className="bar-chart"><i /><i /><i /><i /><i /><i /><i /></div>
                  <div className="chart-labels"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div>
                </div>
              </div>
            </div>
          </div>
          <div className="floating-card floating-left"><span className="float-icon"><Sparkles size={16} /></span><div><strong>AI task created</strong><small>Project brief · just now</small></div></div>
          <div className="floating-card floating-right"><span className="float-icon float-purple">↗</span><div><strong>Productivity up 24%</strong><small>Your team is on a roll</small></div></div>
        </div>
      </div>
    </section>
  )
}
