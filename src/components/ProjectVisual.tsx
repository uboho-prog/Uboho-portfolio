import type { ProjectVisualType } from '../data/projects'
import PaySplitPreview from './PaySplitPreview'

interface ProjectVisualProps {
  type: ProjectVisualType
}

const CAPTIONS: Record<ProjectVisualType, string> = {
  terminal: 'IMPACT / 001',
  radar: 'FINTECH / 002',
  branches: 'COMMERCE / 003',
  mail: 'LEARNING / 004',
  leaf: 'VISION / 005',
  paysplit: 'ALLOCATION / 006',
}

function TerminalVisual() {
  return (
    <div className="w-[86%] max-w-[360px] overflow-hidden rounded-lg border border-line/90 bg-midnight/70 shadow-[0_20px_45px_rgba(0,0,0,0.45)]">
      <div className="flex items-center justify-between border-b border-line/80 px-4 py-2.5 font-mono text-[8px] tracking-label text-subtle">
        <span>COMMUNITY / PLATFORM</span>
        <span aria-hidden="true">● ● ●</span>
      </div>
      <div className="space-y-3 px-4 py-5 font-mono text-[10px] leading-none text-ink-muted">
        <p className="flex items-center gap-2">
          <span className="text-lavender">✓</span> mission &amp; care
        </p>
        <p className="flex items-center gap-2">
          <span className="text-lavender">✓</span> events &amp; updates
        </p>
        <p className="flex items-center gap-2">
          <span className="text-lavender">✓</span> community contact
        </p>
        <p className="text-lavender">_</p>
      </div>
    </div>
  )
}

function RadarVisual() {
  return (
    <div className="relative grid size-44 place-items-center rounded-full border border-lavender/30 bg-[radial-gradient(circle,rgba(181,106,245,0.07),transparent_68%)] sm:size-52">
      <span className="absolute inset-[22px] rounded-full border border-line" />
      <span className="absolute inset-[46px] rounded-full border border-line" />
      <span className="absolute inset-[68px] rounded-full border border-line" />
      <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,transparent_282deg,rgba(181,106,245,0.18)_345deg,transparent_360deg)] animate-[spin_9s_linear_infinite]" />
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-line/80" />
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-line/80" />
      <span className="absolute left-[58%] top-[30%] size-1.5 rounded-full bg-lavender shadow-[0_0_10px_rgba(181,106,245,0.9)]" />
      <span className="absolute left-[28%] bottom-[32%] size-1 rounded-full bg-lilac/80 shadow-[0_0_8px_rgba(220,203,255,0.7)]" />
      <span className="relative z-10 text-center font-mono text-[8px] uppercase leading-[1.5] tracking-label text-lavender">
        Step
        <br />
        forward
      </span>
    </div>
  )
}

function BranchesVisual() {
  return (
    <svg
      viewBox="0 0 320 220"
      className="h-[72%] w-[82%] max-w-[340px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M64 110H160M160 110H256M160 110V52M160 110V168M160 52H216M160 168H216"
        stroke="#2A2640"
        strokeWidth="1"
      />
      <path
        d="M64 110H160M160 52H216"
        stroke="#B56AF5"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      {[
        [64, 110],
        [160, 110],
        [216, 52],
        [216, 168],
        [256, 110],
      ].map(([x, y], index) => (
        <g key={`${x}-${y}`}>
          <rect
            x={x - 7}
            y={y - 7}
            width="14"
            height="14"
            rx="3"
            fill="#171525"
            stroke={index === 1 ? '#DCCBFF' : '#B56AF5'}
            strokeOpacity={index === 1 ? 0.8 : 0.45}
          />
          <rect
            x={x - 12}
            y={y - 12}
            width="24"
            height="24"
            rx="6"
            stroke="#B56AF5"
            strokeOpacity="0.08"
          />
        </g>
      ))}
      <circle cx="160" cy="52" r="3" fill="#B56AF5" fillOpacity="0.7" />
    </svg>
  )
}

function MailVisual({ variant }: { variant: 'mail' | 'leaf' }) {
  const isLeaf = variant === 'leaf'

  return (
    <div className="w-[78%] max-w-[290px] -rotate-3 rounded-lg border border-line/90 bg-surface p-4 shadow-[14px_14px_0_rgba(9,9,16,0.75)]">
      <div className="space-y-2.5">
        <div className="h-1 w-2/5 rounded-full bg-line" />
        <div className="h-1 w-full rounded-full bg-line" />
        <div className="h-1 w-2/3 rounded-full bg-line" />
      </div>
      <div className="my-4 flex items-center gap-2 font-mono text-[8px] uppercase tracking-label text-lilac">
        <span className="grid size-4 place-items-center rounded-full border border-lilac/70 text-[9px]">
          {isLeaf ? '⌁' : '∑'}
        </span>
        {isLeaf ? 'Crop analysis' : 'Solve / understand'}
      </div>
      <div className="space-y-2.5">
        <div className="h-1 w-full rounded-full bg-line" />
        <div className="h-1 w-2/5 rounded-full bg-line" />
      </div>
    </div>
  )
}

function ProjectVisual({ type }: ProjectVisualProps) {
  if (type === 'paysplit') {
    return <PaySplitPreview />
  }

  return (
    <div className="relative flex h-full min-h-[240px] w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_62%_28%,rgba(181,106,245,0.13),transparent_62%)] px-6 py-10">
      <div className="dot-field absolute inset-0 opacity-[0.16]" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute inset-x-6 top-5 flex items-center justify-between font-mono text-[8px] uppercase tracking-label text-subtle"
      >
        <span>Preview</span>
        <span>{CAPTIONS[type]}</span>
      </div>

      <div className="relative z-10 flex w-full items-center justify-center">
        {type === 'terminal' ? <TerminalVisual /> : null}
        {type === 'radar' ? <RadarVisual /> : null}
        {type === 'branches' ? <BranchesVisual /> : null}
        {type === 'mail' ? <MailVisual variant="mail" /> : null}
        {type === 'leaf' ? <MailVisual variant="leaf" /> : null}
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-card via-card/50 to-transparent"
      />
      <span className="absolute bottom-4 left-6 font-mono text-[8px] uppercase tracking-label text-subtle">
        {CAPTIONS[type]}
      </span>
    </div>
  )
}

export default ProjectVisual
