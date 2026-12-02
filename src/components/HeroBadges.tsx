import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import SkillIcon from './SkillIcon'

interface HeroBadge {
  name: string
  position: string
  mobile: boolean
}

const BADGES: HeroBadge[] = [
  { name: 'React', position: 'left-[5%] sm:left-[2%] top-[20%]', mobile: true },
  {
    name: 'TypeScript',
    position: 'left-[2%] top-[44%]',
    mobile: false,
  },
  { name: 'Python', position: 'left-[6%] sm:left-[2%] top-[68%]', mobile: true },
  {
    name: 'FastAPI',
    position: 'left-[2%] top-[86%]',
    mobile: false,
  },
  { name: 'Go', position: 'left-[98%] top-[20%]', mobile: false },
  { name: 'Linux', position: 'left-[95%] sm:left-[98%] top-[44%]', mobile: true },
  {
    name: 'Gemini API',
    position: 'left-[98%] top-[68%]',
    mobile: false,
  },
  { name: 'Git', position: 'left-[94%] sm:left-[98%] top-[86%]', mobile: true },
]

function HeroBadges() {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      if (reduceMotion) return

      const badges = gsap.utils.toArray<HTMLElement>(
        '[data-hero-badge]',
        scope.current,
      )

      badges.forEach((badge, index) => {
        const driftY = index % 2 === 0 ? 6 + (index % 3) * 2 : -(6 + (index % 3) * 2)
        const driftX = index % 3 === 0 ? 3 : -2
        const rotation = index % 2 === 0 ? 0.8 : -0.8

        gsap.to(badge, {
          y: driftY,
          x: driftX,
          rotation,
          duration: 3.2 + (index % 4) * 0.7,
          delay: 0.5 + index * 0.32,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      })
    },
    { scope },
  )

  return (
    <div ref={scope} aria-hidden="true" className="absolute inset-0 z-10">
      {BADGES.map((badge) => (
        <div
          key={badge.name}
          className={`absolute -translate-x-1/2 -translate-y-1/2 ${badge.position} ${
            badge.mobile ? 'block' : 'hidden sm:block'
          }`}
        >
          <div
            data-hero-badge
            className="flex items-center gap-1 rounded-xl border border-[rgba(220,203,255,0.14)] bg-[rgba(23,21,37,0.6)] px-1.5 py-1 backdrop-blur-md sm:gap-2 sm:px-2.5 sm:py-2"
          >
            <SkillIcon
              name={badge.name}
              className="size-2.5 shrink-0 sm:size-3.5"
            />
            <span className="whitespace-nowrap font-mono text-[8px] leading-none text-ink sm:text-[11px]">
              {badge.name}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default HeroBadges
