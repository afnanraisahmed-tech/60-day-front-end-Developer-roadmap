import { useState } from 'react'
import { ArrowRight, Check, Clock3, ListChecks, Sparkles, WandSparkles } from 'lucide-react'
import { samplePrompts } from '../data/landingData'

function createWorkflow(goal) {
  return {
    goal,
    tasks: [
      `Define the outcome for “${goal}”`,
      'Break the work into clear milestones',
      'Assign owners and set realistic due dates',
      'Review progress and share a wrap-up',
    ],
    automations: [
      'Create a shared project board',
      'Notify owners when a task is blocked',
      'Send an automatic progress recap',
    ],
    timeSaved: '3.5 hours',
  }
}

export default function WorkflowPlayground() {
  const [goal, setGoal] = useState('')
  const [workflow, setWorkflow] = useState(null)
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedGoal = goal.trim()

    if (!trimmedGoal) {
      setError('Enter a workflow goal to generate your plan.')
      return
    }

    setError('')
    setWorkflow(createWorkflow(trimmedGoal))
  }

  function selectPrompt(prompt) {
    setGoal(prompt)
    setError('')
    setWorkflow(null)
  }

  return (
    <section className="section playground-section" id="playground">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow"><Sparkles size={14} /> Try FlowAI</span>
          <h2>Turn a goal into a workflow</h2>
          <p>Describe what you want to accomplish and preview the tasks and automations FlowAI can organize for your team.</p>
        </div>
        <div className="playground-card">
          <div className="playground-form-side">
            <div className="playground-title"><span className="playground-icon"><WandSparkles size={18} /></span><div><strong>AI Workflow Builder</strong><small>Start with a goal. We’ll map the next steps.</small></div></div>
            <form onSubmit={handleSubmit}>
              <label htmlFor="workflow-goal">What would you like your team to do?</label>
              <textarea
                id="workflow-goal"
                value={goal}
                onChange={event => {
                  setGoal(event.target.value)
                  setError('')
                }}
                maxLength={120}
                placeholder="e.g. Launch a 2-week product sprint"
                rows={3}
                aria-describedby={error ? 'workflow-error' : 'workflow-hint'}
              />
              {error
                ? <p className="form-error" id="workflow-error" role="alert">{error}</p>
                : <p className="field-hint" id="workflow-hint">Keep it short and specific for the best plan.</p>}
              <button className="button generate-button" type="submit">Generate workflow <ArrowRight size={17} /></button>
            </form>
            <div className="sample-prompts">
              <span>Or try a sample</span>
              <div>
                {samplePrompts.map(prompt => (
                  <button className="sample-prompt" type="button" key={prompt} onClick={() => selectPrompt(prompt)}>
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="workflow-output" aria-live="polite">
            {workflow ? (
              <>
                <div className="output-header"><div><span className="output-kicker">YOUR WORKFLOW</span><h3>{workflow.goal}</h3></div><span className="saved-badge"><Clock3 size={14} /> {workflow.timeSaved} saved</span></div>
                <div className="output-columns">
                  <div className="output-group"><h4><ListChecks size={16} /> Suggested tasks</h4><ol>{workflow.tasks.map((task, index) => <li key={task}><span>{String(index + 1).padStart(2, '0')}</span>{task}</li>)}</ol></div>
                  <div className="output-group"><h4><WandSparkles size={16} /> Automations to enable</h4><ul>{workflow.automations.map(step => <li key={step}><span><Check size={12} /></span>{step}</li>)}</ul></div>
                </div>
                <p className="estimate-note">Local preview only: tasks use a sample template, no AI service is called, and time saved is an estimate.</p>
              </>
            ) : (
              <div className="output-empty">
                <div className="empty-orbit"><Sparkles size={23} /></div>
                <strong>Your workflow preview will appear here</strong>
                <p>Pick a sample prompt or describe a goal to see suggested tasks, automations, and an estimated time saving.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
