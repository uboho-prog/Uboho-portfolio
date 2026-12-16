import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import HeroArt from './HeroArt'
import HeroBackground from './HeroBackground'

interface HeroProps {
  onNavigate: (id: string) => void
}

function Hero({ onNavigate }: HeroProps) {
  const scope = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      if (reduceMotion) {
        gsap.set('[data-hero-anim], [data-hero-portrait]', {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'none',
        })
        gsap.set('[data-hero-ring]', { opacity: 1 })
        return
      }

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      })

      tl.fromTo(
        '[data-hero-anim]',
        { opacity: 0, y: 30, filter: 'blur(8px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.9,
          stagger: 0.12,
        },
        0.05,
      )
        .fromTo(
          '[data-hero-ring]',
          { opacity: 0 },
          { opacity: 1, duration: 1.6, ease: 'power2.out' },
          0.1,
        )
        .fromTo(
          '[data-hero-portrait]',
          { opacity: 0, scale: 0.94, y: 18 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.2,
            ease: 'power3.out',
          },
          0.3,
        )
    },
    { scope },
  )

  const navigate = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    event.preventDefault()
    onNavigate(id)
  }

  return (
    <section
      ref={scope}
      id="page-home"
      tabIndex={-1}
      aria-labelledby="hero-heading"
      className="relative h-svh min-h-svh overflow-hidden bg-midnight pb-24 pt-20 sm:pb-28 sm:pt-24"
    >
      <HeroBackground />

      <div className="hero-inner relative z-10 mx-auto flex h-full w-[min(1180px,88%)] flex-col">
        <div className="grid flex-1 items-center gap-10 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div className="hero-copy relative z-10 min-w-0">
            <p data-hero-anim className="eyebrow opacity-0">
              <span className="eyebrow-line" aria-hidden="true" />
              Hello, I am
            </p>

            <h1
              data-hero-anim
              id="hero-heading"
              className="mt-5 text-[clamp(48px,7.4vw,88px)] leading-[0.92] tracking-[-0.065em] text-ink opacity-0"
            >
              <span className="block">Uboho</span>
              <em className="block">Akpanitiat</em>
            </h1>

            <p
              data-hero-anim
              className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10px] tracking-[0.08em] text-ink-muted opacity-0 sm:text-[11px]"
            >
              <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
                AI-Native Software Engineering{' '}
                <span aria-hidden="true" className="text-lavender">
                  x
                </span>
              </span>{' '}
              <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
                Cybersecurity{' '}
                <span aria-hidden="true" className="text-lavender">
                  x
                </span>
              </span>{' '}
              <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
                Product Management
              </span>
            </p>

            <p
              data-hero-anim
              className="hero-lede mt-5 max-w-[500px] text-[14px] leading-[1.8] text-ink-muted opacity-0 sm:mt-7 sm:text-[15px] sm:leading-[1.85]"
            >
              I combine technical development, AI integration,
              security-conscious thinking and product decision-making to turn
              meaningful problems into practical, dependable digital solutions.
            </p>

            <div
              data-hero-anim
              className="hero-actions mt-7 flex flex-wrap items-center gap-x-8 gap-y-5 opacity-0 sm:mt-9"
            >
              <a
                href="#projects"
                onClick={(event) => navigate(event, 'projects')}
                data-float="true"
                className="group inline-flex items-center gap-6 rounded-full bg-fuchsia px-6 py-3.5 text-[12px] font-bold text-midnight transition-[background-color,box-shadow] duration-300 hover:shadow-[0_0_34px_rgba(242,10,191,0.35)]"
              >
                Explore selected work
                <span
                  aria-hidden="true"
                  className="text-base transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                >
                  ↘
                </span>
              </a>
              <a
                href="#about"
                onClick={(event) => navigate(event, 'about')}
                data-float="true"
                className="group inline-flex items-center gap-2 text-[12px] font-medium text-ink-muted transition-colors duration-300 hover:text-lavender"
              >
                A little about me
                <span
                  aria-hidden="true"
                  className="text-lavender transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
            </div>
          </div>

          <HeroArt />
        </div>

        <div
          data-hero-anim
          className="hero-footer hidden items-center justify-between gap-4 border-t border-line/70 pt-5 font-mono text-[8px] uppercase tracking-label text-subtle opacity-0 sm:flex"
        >
          <span className="flex items-center gap-3">
            <span
              className="inline-block h-px w-6 bg-lavender/50"
              aria-hidden="true"
            />
            Navigate / select a section
          </span>
          <span className="flex items-center gap-4">
            <span aria-hidden="true" className="text-lavender">
              ↓
            </span>
            01 / 07
          </span>
        </div>
      </div>
    </section>
  )
}

export default Hero
