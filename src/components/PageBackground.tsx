import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

interface PageBackgroundProps {
  /** Use the alternate #0E0D18 surface. */
  alternate?: boolean
}

function PageBackground({ alternate = false }: PageBackgroundProps) {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      if (reduceMotion) return

      const glows = gsap.utils.toArray<HTMLElement>(
        '[data-page-glow]',
        scope.current,
      )

      glows.forEach((glow, index) => {
        gsap.to(glow, {
          x: index % 2 === 0 ? 34 : -28,
          y: index % 2 === 0 ? -22 : 26,
          scale: 1.05,
          duration: 15 + index * 4,
          delay: index * 1.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      })
    },
    { scope },
  )

  return (
    <div
      ref={scope}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className={`absolute inset-0 ${
          alternate ? 'bg-midnight-alt' : 'bg-midnight'
        }`}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,9,16,0.12)_0%,rgba(9,9,16,0.24)_38%,rgba(9,9,16,0.74)_100%)]" />

      <div
        data-page-glow
        className="absolute -right-[26%] -top-[30%] h-[62vh] min-h-[360px] w-[62vw] min-w-[360px] rounded-full bg-[radial-gradient(circle,rgba(181,106,245,0.13),rgba(181,106,245,0.04)_46%,transparent_70%)] blur-3xl will-change-transform"
      />
      <div
        data-page-glow
        className="absolute -left-[28%] top-[38%] h-[58vh] min-h-[320px] w-[58vw] min-w-[320px] rounded-full bg-[radial-gradient(circle,rgba(181,106,245,0.1),transparent_68%)] blur-3xl will-change-transform"
      />
      <div
        data-page-glow
        className="absolute bottom-[-20%] right-[16%] h-[42vh] min-h-[240px] w-[42vw] min-w-[240px] rounded-full bg-[radial-gradient(circle,rgba(220,203,255,0.07),transparent_68%)] blur-3xl will-change-transform"
      />

      <div className="quiet-grid absolute inset-0 opacity-[0.05] [mask-image:radial-gradient(ellipse_at_center,black_18%,transparent_78%)]" />

      <svg
        className="absolute inset-0 h-full w-full opacity-40"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="#2A2640" strokeWidth="1">
          <path d="M0 246H148V198H286V234H404" />
          <path d="M0 690H122V736H264V700H372" />
          <path d="M1440 188H1304V238H1168V206H1058" />
          <path d="M1440 632H1318V578H1192V616H1104" />
          <path d="M854 0V74H914V112H1022" />
          <path d="M286 900V824H346V776H428" />
          <path d="M1440 392H1352V342H1256" />
          <path d="M0 474H82V430H168" />
        </g>

        <g stroke="#B56AF5" strokeOpacity="0.16" strokeWidth="0.8">
          <path d="M148 246V296H228" />
          <path d="M122 690V648H202" />
          <path d="M1304 188V138H1228" />
          <path d="M1318 632V680H1246" />
          <path d="M854 74H776V118" />
          <circle cx="228" cy="296" r="2.5" fill="#B56AF5" fillOpacity="0.3" />
          <circle cx="202" cy="648" r="2.5" fill="#B56AF5" fillOpacity="0.3" />
          <circle cx="1246" cy="680" r="2.5" fill="#B56AF5" fillOpacity="0.3" />
        </g>
      </svg>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_28%,rgba(9,9,16,0.52)_100%)]" />

      <span className="absolute left-4 top-24 h-8 w-8 border-l border-t border-lavender/20 sm:left-6 sm:top-28" />
      <span className="absolute right-4 top-24 h-8 w-8 border-r border-t border-lavender/20 sm:right-6 sm:top-28" />
      <span className="absolute bottom-24 left-4 h-8 w-8 border-b border-l border-lavender/15 sm:bottom-28 sm:left-6" />
      <span className="absolute bottom-24 right-4 h-8 w-8 border-b border-r border-lavender/15 sm:bottom-28 sm:right-6" />

      <span className="absolute right-6 top-24 font-mono text-[8px] uppercase tracking-label text-subtle/50 sm:right-10 sm:top-28">
        <span className="text-fuchsia/70">U</span>
        <span className="text-lavender/70">B</span> / Portfolio
      </span>
      <span className="absolute bottom-24 left-6 font-mono text-[8px] uppercase tracking-label text-subtle/50 sm:bottom-28 sm:left-10">
        Lagos / NG
      </span>
      <span className="absolute bottom-24 right-6 hidden font-mono text-[8px] uppercase tracking-label text-subtle/50 sm:bottom-28 sm:right-10 sm:inline">
        System / Online
      </span>
    </div>
  )
}

export default PageBackground
