export type ProjectCategory = 'engineering' | 'ai' | 'in-development'

export type ProjectVisualType = 'terminal' | 'radar' | 'branches' | 'mail' | 'leaf'

export type ProjectStatus = 'deployed' | 'in-progress' | 'archived'

export interface ProjectLink {
  href: string
  label: string
}

export interface ProjectSection {
  title: string
  paragraphs: string[]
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
  /** Optional lead paragraph for the project detail page. */
  overview?: string
  /** Optional titled sections for the project detail page. */
  sections?: ProjectSection[]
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
    overview:
      'An independent Roman Catholic lay apostolate supporting retired, frail priests with comfortable housing, qualified nursing care, a prayerful community, and family companionship. Built the donation flow with an integrated Paystack plugin, server-side payment verification, and MD5 idempotency keys so a donation never gets charged twice, plus an event booking system for registrations.',
    sections: [
      {
        title: "Supporting the organisation's work online",
        paragraphs: [
          'St. John Mary Vianney Group is an independent Roman Catholic lay apostolate supporting retired and frail priests. Its work includes housing, nursing care, prayerful community, and companionship. The website gives visitors a way to learn about that mission and take part through donations and event registrations.',
        ],
      },
      {
        title: 'Donation handling',
        paragraphs: [
          'The donation flow integrates Paystack with a Node.js and Express backend. Payment verification happens on the server, allowing the application to check the transaction with the payment provider before treating it as confirmed. The integration also uses idempotency keys to identify repeated donation requests. This addresses a practical payment-flow concern: a retry should be recognisable as the same operation instead of being processed as an unrelated donation. Verification and duplicate handling are distinct parts of that flow.',
        ],
      },
      {
        title: 'Event registration and delivery',
        paragraphs: [
          'An event booking system supports registrations alongside donations. Together, these features give the organisation two concrete ways for visitors to participate, covering financial support and attendance. The site is deployed on Vercel and can be explored through the live link below.',
        ],
      },
    ],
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
    id: 'stepfi',
    index: '02',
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
    overview:
      'An open-source buy-now-pay-later protocol on Stellar and Soroban for learners, interns and early-career developers. I worked on the frontend and UI/UX, integrating the existing Soroban smart contracts with the interface.',
    sections: [
      {
        title: 'A buy-now-pay-later protocol on Stellar',
        paragraphs: [
          'StepFi is an open-source buy-now-pay-later protocol built on Stellar and Soroban for learners, interns and early-career developers.',
        ],
      },
      {
        title: 'Frontend and contract integration',
        paragraphs: [
          'I worked on the frontend and UI/UX, integrating the existing Soroban smart contracts with the interface.',
        ],
      },
      {
        title: 'Delivery',
        paragraphs: [
          'The project is live and can be explored through the link below.',
        ],
      },
    ],
    technologies: ['Stellar', 'Soroban', 'Frontend', 'UI/UX'],
  },
  {
    id: 'purpleberry',
    index: '03',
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
    overview:
      'A deployed e-commerce experience for PurpleBerry, with frontend development and UI/UX work focused on a clear, customer-facing shopping flow.',
    sections: [
      {
        title: 'An e-commerce storefront',
        paragraphs: [
          'PurpleBerry is a deployed e-commerce storefront with a customer-facing shopping flow.',
        ],
      },
      {
        title: 'Frontend and UI/UX',
        paragraphs: [
          'Frontend development and UI/UX work focused on a clear, customer-facing shopping flow.',
        ],
      },
      {
        title: 'Delivery',
        paragraphs: [
          'The store is deployed and can be explored through the live link below.',
        ],
      },
    ],
    technologies: ['Web development', 'E-commerce', 'Deployed'],
  },
  {
    id: 'math-mentor',
    index: '04',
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
    overview:
      'An AI-powered mathematics problem solver and tutor designed to help learners work through mathematical questions and understand the reasoning. Frontend contribution.',
    sections: [
      {
        title: 'An AI maths tutor',
        paragraphs: [
          'Math Mentor is an AI-powered mathematics problem solver and tutor designed to help learners work through mathematical questions and understand the reasoning.',
        ],
      },
      {
        title: 'Frontend contribution',
        paragraphs: [
          'I contributed to the frontend of the project.',
        ],
      },
      {
        title: 'Delivery',
        paragraphs: [
          'The project is live and can be explored through the link below.',
        ],
      },
    ],
    technologies: ['AI', 'EdTech', 'Deployed'],
  },
  {
    id: 'leafguard',
    index: '05',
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
    overview:
      'An AI crop disease recognition project in development. LeafGuard validates uploaded images, identifies crop types, analyses symptoms, suggests possible diseases, assesses plant health, reports confidence and offers recommendations.',
    sections: [
      {
        title: 'Crop disease recognition in development',
        paragraphs: [
          'LeafGuard is an AI crop disease recognition project in development. It validates uploaded images, identifies crop types, analyses symptoms, suggests possible diseases, assesses plant health, reports confidence and offers recommendations.',
        ],
      },
      {
        title: 'Application stack',
        paragraphs: [
          'The project uses Python, FastAPI, the Gemini API, Pydantic, Pillow, Jinja2, JavaScript and Pytest.',
        ],
      },
      {
        title: 'Current status',
        paragraphs: [
          "LeafGuard's AI assessment is preliminary and is not a substitute for professional agricultural diagnosis.",
        ],
      },
    ],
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
