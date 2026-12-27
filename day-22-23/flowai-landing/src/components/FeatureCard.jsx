import {
  ChartNoAxesCombined,
  Lightbulb,
  ListTodo,
  Sparkles,
  UsersRound,
  Workflow,
} from 'lucide-react'

const featureIcons = {
  sparkles: Sparkles,
  listTodo: ListTodo,
  workflow: Workflow,
  users: UsersRound,
  chartNoAxesCombined: ChartNoAxesCombined,
  lightbulb: Lightbulb,
}

export default function FeatureCard({ feature }) {
  const Icon = featureIcons[feature.icon]

  return (
    <article className="feature-card">
      <div className="feature-icon"><Icon size={23} strokeWidth={1.8} /></div>
      <h3>{feature.title}</h3>
      <p>{feature.description}</p>
      <a href="#about">Learn more <span aria-hidden="true">→</span></a>
    </article>
  )
}
