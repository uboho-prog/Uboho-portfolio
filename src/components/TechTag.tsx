import type { ReactNode } from 'react'

interface TechTagProps {
  children: ReactNode
}

function TechTag({ children }: TechTagProps) {
  return (
    <span className="inline-flex rounded-full border border-[rgba(181,106,245,0.45)] bg-[linear-gradient(135deg,rgba(181,106,245,0.24),rgba(181,106,245,0.06))] px-3 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-lilac transition-[border-color,filter] duration-300 hover:border-lavender hover:brightness-125">
      {children}
    </span>
  )
}

export default TechTag
