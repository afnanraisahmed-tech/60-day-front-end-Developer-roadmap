export const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
]

export const trustedCompanies = [
  'Northstar Labs',
  'Kestrel Cloud',
  'Meridian Bio',
  'HarborPay',
  'Solstice Works',
]

export const features = [
  {
    title: 'AI Content Generation',
    description: 'Turn a rough idea into polished copy, briefs, and project plans in moments.',
    icon: 'sparkles',
  },
  {
    title: 'Smart Task Management',
    description: 'Keep priorities clear with intelligent task lists that adapt to your workload.',
    icon: 'listTodo',
  },
  {
    title: 'Workflow Automation',
    description: 'Automate repetitive steps and give your team more time for meaningful work.',
    icon: 'workflow',
  },
  {
    title: 'Team Collaboration',
    description: 'Bring conversations, files, and feedback together around every project.',
    icon: 'users',
  },
  {
    title: 'Advanced Analytics',
    description: 'Track progress and performance with clear, real-time team dashboards.',
    icon: 'chartNoAxesCombined',
  },
  {
    title: 'AI-Powered Insights',
    description: 'Spot bottlenecks early and get actionable recommendations to move ahead.',
    icon: 'lightbulb',
  },
]

export const steps = [
  {
    number: '01',
    title: 'Create Your Account',
    description: 'Set up your workspace in minutes and invite your team to join in.',
    icon: 'userRoundPlus',
  },
  {
    number: '02',
    title: 'Connect Your Workflow',
    description: 'Bring your projects and processes together in one simple workspace.',
    icon: 'unplug',
  },
  {
    number: '03',
    title: 'Let AI Handle the Rest',
    description: 'Automate busywork and focus your energy on work that matters.',
    icon: 'wandSparkles',
  },
]

export const dashboardStats = [
  { label: 'Total Projects', value: '24', change: '+12.8%', progress: 76, icon: 'layers3', tone: 'violet' },
  { label: 'Completed Tasks', value: '1,284', change: '+8.2%', progress: 68, icon: 'circleCheck', tone: 'blue' },
  { label: 'Productivity Score', value: '94.6%', change: '+4.6%', progress: 94, icon: 'gauge', tone: 'indigo' },
]

export const weeklyActivity = [
  { day: 'Mon', value: 46 },
  { day: 'Tue', value: 70 },
  { day: 'Wed', value: 56 },
  { day: 'Thu', value: 88 },
  { day: 'Fri', value: 64 },
  { day: 'Sat', value: 38 },
  { day: 'Sun', value: 58 },
]

export const recentActivities = [
  { title: 'Campaign brief completed', detail: 'Marketing workspace · 12 min ago', initials: 'JL', tone: 'lavender' },
  { title: 'Sprint board updated', detail: 'Product team · 38 min ago', initials: 'MK', tone: 'peach' },
  { title: 'AI generated project summary', detail: 'Website redesign · 1 hour ago', initials: 'AR', tone: 'mint' },
]

export const dashboardAutomations = [
  {
    name: 'Weekly project recap',
    description: 'Send a progress summary to the workspace every Friday.',
    runs: '12 runs this month',
    enabled: true,
  },
  {
    name: 'Due date reminders',
    description: 'Notify task owners one day before a deadline.',
    runs: '38 runs this month',
    enabled: true,
  },
  {
    name: 'New task assignment',
    description: 'Post a team update when a task gets an owner.',
    runs: '24 runs this month',
    enabled: false,
  },
]

export const samplePrompts = [
  'Launch a 2-week product sprint',
  'Plan a customer feedback campaign',
  'Prepare a monthly team report',
]

export const testimonials = [
  {
    quote: 'FlowAI gave our team the clarity we were missing. We spend less time coordinating and more time building.',
    name: 'Olivia Bennett',
    role: 'VP of Operations, Northstar Labs',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=96&h=96&q=80',
  },
  {
    quote: 'Our workflows finally feel effortless. The AI insights are practical, and the whole team was onboard in a day.',
    name: 'Ethan Walker',
    role: 'Co-founder, HarborPay',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=96&h=96&q=80',
  },
  {
    quote: 'FlowAI has become the command center for our projects. We have better visibility and our deadlines are easier to hit.',
    name: 'Priya Shah',
    role: 'Product Director, Meridian Bio',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=96&h=96&q=80',
  },
]

export const plans = [
  {
    name: 'Starter',
    monthlyPrice: 0,
    annualDiscount: 0,
    description: 'Everything you need to get organized.',
    features: ['Up to 5 team members', 'Core AI assistant', 'Unlimited tasks', 'Basic integrations', 'Community support'],
  },
  {
    name: 'Professional',
    monthlyPrice: 19,
    annualDiscount: 20,
    description: 'More power for teams ready to grow.',
    features: ['Unlimited team members', 'Advanced AI workflows', 'Unlimited projects', 'Premium integrations', 'Priority support'],
    popular: true,
  },
  {
    name: 'Enterprise',
    monthlyPrice: 49,
    annualDiscount: 20,
    description: 'Advanced control for larger teams.',
    features: ['Everything in Professional', 'Custom AI models', 'Advanced permissions', 'Dedicated success manager', 'Enterprise security'],
  },
]

export const faqs = [
  {
    question: 'What is FlowAI?',
    answer: 'FlowAI is an AI-powered productivity workspace that brings tasks, projects, automation, and team collaboration into one place.',
  },
  {
    question: 'Can I try FlowAI for free?',
    answer: 'Absolutely. The Starter plan is free and includes everything a small team needs to organize work and try FlowAI.',
  },
  {
    question: 'Do I need technical skills to use FlowAI?',
    answer: 'No. FlowAI is designed for everyone. You can create workflows with simple controls and ask the AI assistant for help in plain language.',
  },
  {
    question: 'Can I connect the tools my team already uses?',
    answer: 'Yes. FlowAI supports popular productivity, communication, and file-sharing integrations, with more available on paid plans.',
  },
  {
    question: 'How does FlowAI keep my data secure?',
    answer: 'Your workspace is protected with encryption in transit and at rest, secure access controls, and privacy-first AI processing.',
  },
]

export const footerColumns = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Integrations', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Changelog', href: '#top' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '#about' },
      { label: 'Help center', href: '#faq' },
      { label: 'Workflow guide', href: '#about' },
      { label: 'Community', href: '#footer' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', href: '#about' },
      { label: 'Careers', href: 'mailto:careers@flowai.com' },
      { label: 'Contact', href: 'mailto:hello@flowai.com' },
      { label: 'Privacy', href: '#footer' },
    ],
  },
]

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/flowai', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/flowai', icon: 'linkedin' },
  { label: 'Twitter', href: 'https://x.com/flowai', icon: 'twitter' },
]
