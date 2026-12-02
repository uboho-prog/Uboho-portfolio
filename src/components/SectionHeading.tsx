import type { ReactNode } from 'react'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  note?: string
  headingId: string
}

function SectionHeading({
  eyebrow,
  title,
  note,
  headingId,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 flex flex-col gap-7 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2
          id={headingId}
          className="mt-5 max-w-[620px] text-balance text-[clamp(42px,6.4vw,76px)] leading-[0.98] tracking-[-0.055em] text-ink"
        >
          {title}
        </h2>
      </div>
      {note ? (
        <p className="max-w-[330px] text-sm leading-[1.8] text-ink-muted">
          {note}
        </p>
      ) : null}
    </div>
  )
}

export default SectionHeading
