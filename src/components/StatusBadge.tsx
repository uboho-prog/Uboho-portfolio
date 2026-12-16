import type { ProjectStatus } from '../data/projects'

interface StatusBadgeProps {
  status: ProjectStatus
}

const STATUS_STYLES: Record<
  ProjectStatus,
  { label: string; wrapper: string; dot: string }
> = {
  deployed: {
    label: 'Deployed',
    wrapper:
      'border-status-green/40 bg-[linear-gradient(135deg,rgba(110,231,183,0.18),rgba(110,231,183,0.04))] text-status-green',
    dot: 'bg-status-green animate-status-pulse shadow-[0_0_8px_rgba(110,231,183,0.9)]',
  },
  'in-progress': {
    label: 'In Dev',
    wrapper:
      'border-status-amber/40 bg-[linear-gradient(135deg,rgba(252,211,77,0.16),rgba(252,211,77,0.03))] text-status-amber',
    dot: 'bg-status-amber animate-status-pulse shadow-[0_0_8px_rgba(252,211,77,0.85)]',
  },
  archived: {
    label: 'Archived',
    wrapper: 'border-lavender/25 bg-lavender/5 text-lavender/75',
    dot: 'bg-lavender/70',
  },
  proposed: {
    label: 'Proposed',
    wrapper: 'border-lavender/25 bg-lavender/5 text-lavender/75',
    dot: 'bg-lavender/70',
  },
}

function StatusBadge({ status }: StatusBadgeProps) {
  const style = STATUS_STYLES[status]

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] ${style.wrapper}`}
    >
      <span
        aria-hidden="true"
        className={`inline-block size-1.5 rounded-full ${style.dot}`}
      />
      {style.label}
    </span>
  )
}

export default StatusBadge
