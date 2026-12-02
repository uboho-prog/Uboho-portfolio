import type { ReactNode } from 'react'
import PageBackground from './PageBackground'

interface PageShellProps {
  children: ReactNode
  /** Use the alternate section surface (#0E0D18). */
  alternate?: boolean
}

function PageShell({ children, alternate = false }: PageShellProps) {
  return (
    <div className="relative min-h-svh overflow-hidden pb-40 pt-28 sm:pt-32">
      <PageBackground alternate={alternate} />

      <div className="relative z-10 mx-auto w-[min(1180px,88%)]">
        {children}
      </div>
    </div>
  )
}

export default PageShell
