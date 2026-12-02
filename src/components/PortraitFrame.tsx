import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { PROFILE } from '../data/profile'

function PortraitFrame() {
  const [imageFailed, setImageFailed] = useState(false)
  const scope = useRef<HTMLDivElement>(null)
  const floatRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      if (reduceMotion || !floatRef.current) return

      gsap.to(floatRef.current, {
        y: -10,
        duration: 4.6,
        delay: 1.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    },
    { scope },
  )

  return (
    <div
      ref={scope}
      data-hero-portrait
      className="relative mx-auto w-full opacity-0"
    >
      <div className="absolute -inset-12 -z-10 rounded-full bg-[radial-gradient(circle,rgba(255,179,71,0.34),rgba(181,106,245,0.12)_46%,transparent_70%)] blur-2xl sm:-inset-14" />

      <div ref={floatRef} className="relative">
        <div className="relative aspect-[760/1013] overflow-hidden rounded-t-[8rem] rounded-b-2xl border border-line/80 bg-midnight shadow-[0_50px_120px_-40px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(244,241,250,0.06)] sm:rounded-t-[11rem]">
          {imageFailed ? (
            <div className="dot-field absolute inset-0 flex flex-col items-center justify-center gap-6 bg-[radial-gradient(circle_at_50%_42%,rgba(181,106,245,0.2),rgba(23,21,37,0.35)_46%,#090910_78%)]">
              <span className="relative grid size-36 place-items-center rounded-full border border-lavender/20 sm:size-40">
                <span className="absolute inset-3 rounded-full border border-dashed border-lavender/15" />
                <span className="absolute inset-8 rounded-full border border-line/70" />
                <span className="font-display text-[64px] leading-none tracking-[-0.1em] text-fuchsia sm:text-[72px]">
                  U<span className="text-lavender">B</span>
                </span>
              </span>
              <span className="font-mono text-[8px] uppercase tracking-label text-subtle">
                Signal / 001, Lagos, NG
              </span>
            </div>
          ) : (
            <>
              <img
                src={PROFILE.portrait}
                alt=""
                aria-hidden="true"
                width={PROFILE.portraitWidth}
                height={PROFILE.portraitHeight}
                loading="eager"
                decoding="async"
                className="absolute inset-0 h-full w-full scale-110 object-cover object-top opacity-70 blur-2xl brightness-[0.42] saturate-[0.55]"
              />
              <img
                src={PROFILE.portrait}
                alt={PROFILE.portraitAlt}
                width={PROFILE.portraitWidth}
                height={PROFILE.portraitHeight}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                onError={() => setImageFailed(true)}
                className="relative h-full w-full object-cover object-top brightness-[0.94] saturate-[0.9] [mask-image:radial-gradient(ellipse_at_50%_36%,black_48%,rgba(0,0,0,0.75)_68%,transparent_92%)]"
              />
            </>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(181,106,245,0.08)_0%,transparent_28%,rgba(9,9,16,0.08)_64%,rgba(9,9,16,0.5)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,transparent_28%,rgba(42,38,64,0.22)_64%,rgba(9,9,16,0.82)_100%)]"
          />
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-midnight via-midnight/75 to-transparent" />
          <div className="absolute inset-0 ring-1 ring-inset ring-lilac/10" />

          <div className="absolute -left-px top-[22%] h-[46%] w-px bg-gradient-to-b from-transparent via-amber-soft/60 to-transparent" />
          <div className="absolute -right-px top-[16%] h-[34%] w-px bg-gradient-to-b from-transparent via-lavender/40 to-transparent" />

          <div className="absolute inset-y-8 left-0 w-[2px] bg-gradient-to-b from-transparent via-amber/35 to-transparent blur-[1px]" />

          <div className="absolute inset-x-5 bottom-5 hidden items-end justify-between gap-4 md:flex">
            <span className="font-mono text-[7px] uppercase tracking-label">
              <span className="text-fuchsia/70">U</span>
              <span className="text-lavender/70">B</span>
            </span>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="absolute -left-5 top-14 h-10 w-10 border-l border-t border-lavender/30"
        />
        <span
          aria-hidden="true"
          className="absolute -right-4 bottom-12 h-10 w-10 border-b border-r border-lavender/25"
        />
        <span
          aria-hidden="true"
          className="absolute -right-2 top-8 h-1.5 w-1.5 rounded-full bg-amber-soft shadow-[0_0_14px_rgba(255,179,71,0.8)]"
        />
      </div>
    </div>
  )
}

export default PortraitFrame
