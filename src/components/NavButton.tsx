import type { RefObject } from 'react'

interface NavButtonProps {
  open: boolean
  label: string
  activeLabel: string
  onClick: () => void
  buttonRef: RefObject<HTMLButtonElement | null>
  floatRef: RefObject<HTMLDivElement | null>
  labelRef: RefObject<HTMLSpanElement | null>
  iconRef: RefObject<HTMLSpanElement | null>
  lineOneRef: RefObject<HTMLSpanElement | null>
  lineTwoRef: RefObject<HTMLSpanElement | null>
}

function NavButton({
  open,
  label,
  activeLabel,
  onClick,
  buttonRef,
  floatRef,
  labelRef,
  iconRef,
  lineOneRef,
  lineTwoRef,
}: NavButtonProps) {
  return (
    <div className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-1/2 z-[62] -translate-x-1/2 sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))]">
      <div ref={floatRef} data-float={open ? undefined : 'true'}>
        <button
          ref={buttonRef}
          type="button"
          onClick={onClick}
          aria-expanded={open}
          aria-controls="site-navigation"
          aria-label={
            open
              ? 'Close navigation'
              : `Open navigation. Current page: ${activeLabel}.`
          }
          className="group relative flex h-[54px] w-[clamp(188px,60vw,216px)] items-center overflow-hidden rounded-full border border-line/90 bg-surface/70 px-5 text-left text-ink shadow-[0_18px_45px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(244,241,250,0.05)] backdrop-blur-xl transition-[border-color,background-color,box-shadow] duration-300 hover:border-lavender/50 hover:bg-surface/85 hover:shadow-[0_20px_55px_rgba(0,0,0,0.55),0_0_32px_rgba(181,106,245,0.14)]"
        >
          <span
            ref={labelRef}
            className="pointer-events-none flex min-w-0 flex-col items-start gap-1 whitespace-nowrap"
          >
            <span className="font-mono text-[7px] leading-none tracking-label text-subtle">
              CURRENT
            </span>
            <span className="block truncate font-display text-[14px] leading-tight tracking-[-0.02em] text-ink">
              {label}
            </span>
          </span>

          <span
            ref={iconRef}
            aria-hidden="true"
            className="pointer-events-none absolute right-5 top-[calc(50%-6px)] flex w-[18px] flex-col gap-[5px]"
          >
            <span
              ref={lineOneRef}
              className="block h-px w-[18px] origin-center bg-ink"
            />
            <span
              ref={lineTwoRef}
              className="block h-px w-[18px] origin-center bg-ink"
            />
          </span>
        </button>
      </div>
    </div>
  )
}

export default NavButton
