export interface SkillItem {
  name: string
  /** Optional one-line description shown under the skill name. */
  note?: string
}

export interface SkillCategory {
  id: string
  index: string
  icon: string
  title: string
  items: Array<string | SkillItem>
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    index: 'A / 01',
    icon: '⌘',
    title: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'UI/UX'],
  },
  {
    id: 'backend',
    index: 'B / 02',
    icon: '⌁',
    title: 'Backend and APIs',
    items: ['Python', 'Go', 'FastAPI', 'REST APIs'],
  },
  {
    id: 'ai',
    index: 'C / 03',
    icon: '◎',
    title: 'AI Engineering',
    items: ['Gemini API', 'AI-powered integrations', 'Structured AI responses'],
  },
  {
    id: 'security',
    index: 'D / 04',
    icon: '◈',
    title: 'Cybersecurity and Systems',
    items: [
      'Linux',
      'Authentication',
      'API security',
      'Input validation',
      'Secure design',
    ],
  },
  {
    id: 'tools',
    index: 'E / 05',
    icon: '◇',
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Vite'],
  },
  {
    id: 'ai-models',
    index: 'F / 06',
    icon: '⌬',
    title: 'AI / Models & Languages',
    items: [
      {
        name: 'Gemini API',
        note: 'Structured analysis, classification and generated guidance.',
      },
      {
        name: 'Python',
        note: 'Services, data handling and test coverage.',
      },
      {
        name: 'TypeScript',
        note: 'Typed frontend logic and integration work.',
      },
      {
        name: 'JavaScript',
        note: 'Interactive interfaces and browser behaviour.',
      },
    ],
  },
  {
    id: 'deployment',
    index: 'G / 07',
    icon: '⇪',
    title: 'Deployment Tools',
    items: [
      {
        name: 'Vercel',
        note: 'Hosts and serves production frontends.',
      },
      {
        name: 'Netlify',
        note: 'Deploys live product builds.',
      },
      {
        name: 'Paystack',
        note: 'Collects payments for Nigerian commerce.',
      },
    ],
  },
  {
    id: 'product-thinking',
    index: 'H / 08',
    icon: '◌',
    title: 'Product Thinking',
    items: [
      'Product thinking',
      'Requirements',
      'MVP scoping',
      'Prioritisation',
      'Success metrics',
      'Risk framing',
    ],
  },
  {
    id: 'planning-delivery',
    index: 'I / 09',
    icon: '▤',
    title: 'Planning and Delivery',
    items: [
      'Project planning',
      'Task breakdown',
      'Milestone tracking',
      'Stakeholder communication',
      'Product documentation',
      'Jira',
    ],
  },
]
