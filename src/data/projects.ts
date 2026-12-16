export type ProjectCategory = 'engineering' | 'ai' | 'in-development'

export type ProjectVisualType =
  | 'terminal'
  | 'radar'
  | 'branches'
  | 'mail'
  | 'leaf'
  | 'paysplit'

export type ProjectStatus = 'deployed' | 'in-progress' | 'archived' | 'proposed'

export interface ProjectLink {
  href: string
  label: string
}

/**
 * Structured case-study copy for the project detail page. Every field is
 * optional and a section is only rendered when it has content.
 */
export interface CaseStudy {
  /** What the project is, the problem it addresses and who it serves. */
  overview?: string[]
  /** Problem identification, intended users, requirements and feature decisions. */
  productThinking?: string[]
  /** Scope, task breakdown, dependencies and delivery, only where evidenced. */
  planning?: string[]
  /** Technologies, architecture, integrations and actual contributions. */
  implementation?: string[]
  /** What was delivered, what worked and what was learned, only where evidenced. */
  outcome?: string[]
}

export interface Project {
  id: string
  index: string
  categoryLabel: string
  title: string
  description: string
  role: string
  status: string
  /**
   * Optional presentation state for the card badge. Falls back to a value
   * derived from `status` when omitted.
   */
  statusType?: ProjectStatus
  /** Optional window title shown in the project frame title bar. */
  windowTitle?: string
  /** Optional route-specific document title for the detail page. */
  metaTitle?: string
  /** Optional route-specific meta description for the detail page. */
  metaDescription?: string
  /** Optional release date shown in the card footer, e.g. "2026-07". */
  date?: string
  /** Optional public repository URL. The repo button is hidden when absent. */
  repoUrl?: string
  /** Optional screenshot path (e.g. "/images/stepFi.png"). */
  image?: string
  /** Screenshot alternative text. A generic fallback is used when omitted. */
  imageAlt?: string
  /** Intrinsic screenshot width, used to reserve layout space. */
  imageWidth?: number
  /** Intrinsic screenshot height, used to reserve layout space. */
  imageHeight?: number
  categories: ProjectCategory[]
  tags: string[]
  visual: ProjectVisualType
  link?: ProjectLink
  note?: string
  /** Optional structured case study for the project detail page. */
  caseStudy?: CaseStudy
  /** Optional technologies and tools shown on the project detail page. */
  technologies?: string[]
  /** Optional label for the detail page live link. */
  exploreLabel?: string
}

export interface ProjectFilter {
  id: 'all' | ProjectCategory
  label: string
}

export const PROJECT_FILTERS: ProjectFilter[] = [
  { id: 'all', label: 'ALL' },
  { id: 'engineering', label: 'ENGINEERING' },
  { id: 'ai', label: 'AI / PRODUCTS' },
  { id: 'in-development', label: 'IN DEVELOPMENT' },
]

export const PROJECTS: Project[] = [
  {
    id: 'st-john-mary-vianney',
    index: '01',
    categoryLabel: 'SOCIAL IMPACT',
    title: 'St John Mary Vianney',
    description:
      'A digital platform for a community supporting elderly clergy and religious, bringing its mission, care programmes, events and ways to contribute together online.',
    role: 'OWNER & DEVELOPER',
    status: 'LIVE PROJECT',
    statusType: 'deployed',
    categories: ['engineering'],
    tags: ['WEB DEVELOPMENT', 'COMMUNITY', 'DEPLOYED'],
    visual: 'terminal',
    image: '/images/stjohnmaryvianney.png',
    imageAlt:
      'St John Mary Vianney Group homepage with the headline Honoring the Elders Who Gave Their Lives to God, a photo of two Sisters embracing and donation calls to action.',
    imageWidth: 1910,
    imageHeight: 837,
    repoUrl: 'https://github.com/uboho-prog/St.-John-Mary-Vianney',
    link: {
      href: 'https://stjohnmaryvianney.vercel.app/',
      label: 'Visit St John Mary Vianney live site',
    },
    caseStudy: {
      overview: [
        'St John Mary Vianney Group is an independent Roman Catholic lay apostolate supporting retired and frail priests. Its work includes housing, nursing care, a prayerful community and family companionship.',
        'The website brings that mission, its care programmes, its events and its ways to contribute together online, so visitors can learn about the work and take part.',
      ],
      productThinking: [
        'Visitors need a clear way to learn about the mission and a direct way to take part. The site supports two concrete routes for that: donations, which cover financial support, and event registrations, which cover attendance.',
        'Two requirements follow from the build: a donation flow and an event booking system.',
        'Two feature decisions shape the donation flow. Payment verification happens on the server, so a donation is only treated as confirmed after the transaction is checked with the payment provider. Idempotency keys make a retried request recognisable as the same operation, so a donation never gets charged twice.',
      ],
      planning: [
        'The work was delivered as two distinct workflows, donation and event registration, and the site is deployed on Vercel.',
      ],
      implementation: [
        'The donation flow integrates Paystack with a Node.js and Express backend. Payment verification happens on the server, allowing the application to check the transaction with the payment provider before treating it as confirmed. The integration also uses idempotency keys to identify repeated donation requests. This addresses a practical payment-flow concern: a retry should be recognisable as the same operation instead of being processed as an unrelated donation. Verification and duplicate handling are distinct parts of that flow.',
        'An event booking system supports registrations alongside donations. Together, the two features give the organisation two concrete ways for visitors to participate.',
      ],
      outcome: [
        'The site is live on Vercel, with donation and event registration workflows in place.',
      ],
    },
    technologies: [
      'Node.js',
      'Express',
      'Paystack',
      'Vercel',
      'Web development',
      'Community',
      'Deployed',
    ],
    exploreLabel: 'Visit St. John Mary Vianney Group',
  },
  {
    id: 'paysplit',
    index: '02',
    categoryLabel: 'FINTECH / PERSONAL FINANCE',
    title: 'PaySplit',
    description:
      'Structuring a fintech product around automated income allocation, MVP prioritisation, user control and reliable financial workflows.',
    role: 'Product Manager',
    status: 'PROPOSED PRODUCT',
    statusType: 'proposed',
    categories: [],
    tags: ['Product Management', 'Fintech', 'Case study'],
    visual: 'paysplit',
    windowTitle: 'PaySplit | product case study',
    metaTitle: 'PaySplit | Product Management Case Study | Uboho Akpanitiat',
    metaDescription:
      'PaySplit is a proposed fintech product and product management case study by Uboho Akpanitiat, covering requirements, MVP scope, prioritisation, allocation rules, success metrics and risks.',
    imageWidth: 1910,
    imageHeight: 837,
    repoUrl: 'https://github.com/Uboho-prog/PaySplit-Product-Management-Project',
  },
  {
    id: 'stepfi',
    index: '03',
    categoryLabel: 'FINTECH + STELLAR',
    title: 'StepFi',
    description:
      'An open-source buy-now-pay-later protocol on Stellar and Soroban for learners, interns and early-career developers. I worked on the frontend and UI/UX, integrating the existing Soroban smart contracts with the interface.',
    role: 'FRONTEND & UI/UX',
    status: 'LIVE WEBSITE',
    statusType: 'deployed',
    categories: ['engineering'],
    tags: ['STELLAR', 'SOROBAN', 'FRONTEND', 'UI/UX'],
    visual: 'radar',
    image: '/images/stepFi.png',
    imageAlt:
      'StepFi homepage with the headline Step into your future. Step forward. Pay later., a staircase visual and a reputation score for the Stellar buy-now-pay-later protocol.',
    imageWidth: 1918,
    imageHeight: 833,
    link: {
      href: 'https://stepfi.vercel.app/',
      label: 'Visit the StepFi live site',
    },
    caseStudy: {
      overview: [
        'StepFi is an open-source buy-now-pay-later protocol built on Stellar and Soroban for learners, interns and early-career developers.',
        'The project is a live website and the interface can be explored through the link below.',
      ],
      productThinking: [
        'The intended users are learners, interns and early-career developers, the audience named by the protocol.',
        'The product model is buy now, pay later, so the value is in spreading the cost of a purchase over time instead of paying it in one go.',
      ],
      implementation: [
        'I worked on the frontend and UI/UX, integrating the existing Soroban smart contracts with the interface.',
        'The contracts already existed in the protocol. My contribution was the frontend and the interface work that connects them to a person using the product.',
      ],
      outcome: [
        'The project is live and can be explored through the link below.',
      ],
    },
    technologies: ['Stellar', 'Soroban', 'Frontend', 'UI/UX'],
  },
  {
    id: 'purpleberry',
    index: '04',
    categoryLabel: 'COMMERCE / RETAIL',
    title: 'PurpleBerry',
    description:
      'A deployed e-commerce experience for PurpleBerry, with frontend development and UI/UX work focused on a clear, customer-facing shopping flow.',
    role: 'FRONTEND & UI/UX',
    status: 'LIVE PROJECT',
    statusType: 'deployed',
    categories: ['engineering'],
    tags: ['WEB DEVELOPMENT', 'E-COMMERCE', 'DEPLOYED'],
    visual: 'branches',
    image: '/images/Purpleberry.png',
    imageAlt:
      'PurpleBerry storefront showing three perfume bottles named The Signature, Amber Glow and Cherry Temptation on a dark product grid.',
    imageWidth: 1901,
    imageHeight: 832,
    repoUrl: 'https://github.com/uboho-prog/PurpuleBerry',
    link: {
      href: 'https://www.purpleberry-ng.store/',
      label: 'Visit the PurpleBerry live store',
    },
    caseStudy: {
      overview: [
        'PurpleBerry is a deployed e-commerce storefront for fragrance products, presenting items such as The Signature, Amber Glow and Cherry Temptation in a product grid.',
        'The site gives customers a place to browse products and move through a shopping flow online.',
      ],
      productThinking: [
        'The intended users are customers shopping online, and the interface work focused on a clear, customer-facing shopping flow.',
      ],
      implementation: [
        'Frontend development and UI/UX work shaped the storefront and the customer-facing shopping flow.',
      ],
      outcome: [
        'The store is deployed and can be explored through the live link below.',
      ],
    },
    technologies: ['Web development', 'E-commerce', 'Deployed'],
  },
  {
    id: 'math-mentor',
    index: '05',
    categoryLabel: 'AI + EDUCATION',
    title: 'Math Mentor',
    description:
      'An AI-powered mathematics problem solver and tutor designed to help learners work through mathematical questions and understand the reasoning. Frontend contribution.',
    role: 'FRONTEND',
    status: 'LIVE PROJECT',
    statusType: 'deployed',
    categories: ['ai'],
    tags: ['AI', 'EDTECH', 'DEPLOYED'],
    visual: 'mail',
    image: '/images/mathmentor.png',
    imageAlt:
      "Math Mentor homepage with the headline Math isn't boring anymore., a challenge-first learning badge and a Start Solving call to action.",
    imageWidth: 1897,
    imageHeight: 840,
    link: {
      href: 'https://math-mentor.netlify.app/',
      label: 'Visit the Math Mentor live site',
    },
    caseStudy: {
      overview: [
        'Math Mentor is an AI-powered mathematics problem solver and tutor designed to help learners work through mathematical questions and understand the reasoning.',
        'The site presents learning as a challenge and invites visitors to start solving.',
      ],
      productThinking: [
        'The intended users are learners working through mathematical questions.',
        'The product is built around understanding the reasoning rather than only returning an answer.',
      ],
      implementation: [
        'I contributed to the frontend of the project.',
      ],
      outcome: [
        'The project is live and can be explored through the link below.',
      ],
    },
    technologies: ['AI', 'EdTech', 'Deployed'],
  },
  {
    id: 'leafguard',
    index: '06',
    categoryLabel: 'COMPUTER VISION / AI',
    title: 'LeafGuard',
    description:
      'An AI crop disease recognition project in development. LeafGuard validates uploaded images, identifies crop types, analyses symptoms, suggests possible diseases, assesses plant health, reports confidence and offers recommendations.',
    role: 'IN DEVELOPMENT',
    status: 'IN DEVELOPMENT',
    statusType: 'in-progress',
    categories: ['ai', 'in-development'],
    tags: [
      'PYTHON',
      'FASTAPI',
      'GEMINI API',
      'PYDANTIC',
      'PILLOW',
      'JINJA2',
      'JAVASCRIPT',
      'PYTEST',
    ],
    visual: 'leaf',
    image: '/images/LeafGuard.png',
    imageAlt:
      'LeafGuard project open in an editor, showing the Python application structure and JavaScript validation code for image uploads.',
    imageWidth: 1505,
    imageHeight: 981,
    note: "LeafGuard's AI assessment is preliminary and is not a substitute for professional agricultural diagnosis.",
    caseStudy: {
      overview: [
        'LeafGuard is an AI crop disease recognition project in development. It validates uploaded images, identifies crop types, analyses symptoms, suggests possible diseases, assesses plant health, reports confidence and offers recommendations.',
        'The project is still in development, so the application is not presented as a finished or publicly deployed product.',
      ],
      productThinking: [
        'The problem is crop disease recognition from an uploaded photograph: the application takes the image, identifies the crop type, analyses the symptoms and suggests possible diseases.',
        'The build includes checks on uploaded images before analysis, and every assessment reports a confidence level alongside its recommendations.',
      ],
      implementation: [
        'The application uses Python, FastAPI, the Gemini API, Pydantic, Pillow, Jinja2, JavaScript and Pytest.',
        'The analysis flow runs through the Python service and the Gemini API, with Pydantic for structured data and Pillow for image handling. The interface uses Jinja2 templates and JavaScript, including the upload validation.',
      ],
      outcome: [
        'LeafGuard is in development. Its AI assessment is preliminary and is not a substitute for professional agricultural diagnosis.',
      ],
    },
    technologies: [
      'Python',
      'FastAPI',
      'Gemini API',
      'Pydantic',
      'Pillow',
      'Jinja2',
      'JavaScript',
      'Pytest',
    ],
  },
]

export function deriveProjectStatus(project: Project): ProjectStatus {
  if (project.statusType) return project.statusType

  const value = project.status.toLowerCase()
  if (value.includes('progress') || value.includes('development')) {
    return 'in-progress'
  }

  return 'deployed'
}

export function isDeployedProject(project: Project): boolean {
  return deriveProjectStatus(project) === 'deployed'
}

export const DEPLOYED_PROJECT_COUNT = PROJECTS.filter(isDeployedProject).length
