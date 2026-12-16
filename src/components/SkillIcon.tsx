import type { IconType } from 'react-icons'
import {
  SiCss,
  SiFastapi,
  SiGit,
  SiGithub,
  SiGo,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiLinux,
  SiNetlify,
  SiPython,
  SiReact,
  SiTypescript,
  SiVercel,
  SiVite,
} from 'react-icons/si'
import {
  FiBarChart2,
  FiCheckSquare,
  FiClipboard,
  FiCode,
  FiCreditCard,
  FiFileText,
  FiFlag,
  FiKey,
  FiLayers,
  FiLock,
  FiPenTool,
  FiServer,
  FiShield,
  FiTarget,
  FiTerminal,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi'

const SKILL_ICONS: Record<string, IconType> = {
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  React: SiReact,
  'UI/UX': FiPenTool,
  Python: SiPython,
  Go: SiGo,
  FastAPI: SiFastapi,
  'REST APIs': FiServer,
  'Gemini API': SiGooglegemini,
  'AI-powered integrations': FiLayers,
  'Structured AI responses': FiCode,
  Linux: SiLinux,
  Authentication: FiKey,
  'API security': FiShield,
  'Input validation': FiCheckSquare,
  'Secure design': FiLock,
  Git: SiGit,
  GitHub: SiGithub,
  'VS Code': FiTerminal,
  Vite: SiVite,
  Vercel: SiVercel,
  Netlify: SiNetlify,
  Paystack: FiCreditCard,
  'Product thinking': FiTarget,
  Requirements: FiClipboard,
  'MVP scoping': FiLayers,
  Prioritisation: FiBarChart2,
  'Success metrics': FiTrendingUp,
  'Risk framing': FiShield,
  'Project planning': FiClipboard,
  'Task breakdown': FiCheckSquare,
  'Milestone tracking': FiFlag,
  'Stakeholder communication': FiUsers,
  'Product documentation': FiFileText,
  Jira: SiJira,
}

const BRAND_COLORS: Record<string, string> = {
  HTML: '#E34F26',
  CSS: '#1572B6',
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  React: '#61DAFB',
  'UI/UX': '#DCCBFF',
  Python: '#3776AB',
  Go: '#00ADD8',
  FastAPI: '#009688',
  'REST APIs': '#DCCBFF',
  'Gemini API': '#8E75B2',
  'AI-powered integrations': '#DCCBFF',
  'Structured AI responses': '#DCCBFF',
  Linux: '#FCC624',
  Authentication: '#DCCBFF',
  'API security': '#DCCBFF',
  'Input validation': '#DCCBFF',
  'Secure design': '#DCCBFF',
  Git: '#F05032',
  GitHub: '#F4F1FA',
  'VS Code': '#007ACC',
  Vite: '#646CFF',
  Vercel: '#F4F1FA',
  Netlify: '#00C7B7',
  Paystack: '#00C3F7',
  'Product thinking': '#DCCBFF',
  Requirements: '#DCCBFF',
  'MVP scoping': '#DCCBFF',
  Prioritisation: '#DCCBFF',
  'Success metrics': '#DCCBFF',
  'Risk framing': '#DCCBFF',
  'Project planning': '#DCCBFF',
  'Task breakdown': '#DCCBFF',
  'Milestone tracking': '#DCCBFF',
  'Stakeholder communication': '#DCCBFF',
  'Product documentation': '#DCCBFF',
  Jira: '#2684FF',
}

interface SkillIconProps {
  name: string
  className?: string
}

function SkillIcon({ name, className = '' }: SkillIconProps) {
  const Icon = SKILL_ICONS[name] ?? FiCode

  return (
    <Icon
      aria-hidden="true"
      className={className}
      style={{ color: BRAND_COLORS[name] ?? '#DCCBFF' }}
    />
  )
}

export default SkillIcon
