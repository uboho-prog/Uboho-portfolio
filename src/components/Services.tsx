import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  FiCheckSquare,
  FiCode,
  FiCpu,
  FiPenTool,
  FiServer,
  FiShield,
  FiTarget,
  FiUploadCloud,
} from 'react-icons/fi'
import type { IconType } from 'react-icons'
import PageShell from './PageShell'

gsap.registerPlugin(ScrollTrigger)

interface Service {
  title: string
  description: string
  Icon: IconType
  /** Project detail page linked from the card glyph. */
  exampleProjectId?: string
  /** Accessible label for the card glyph link. */
  exampleAriaLabel?: string
}

const SERVICES: Service[] = [
  {
    title: 'Product Thinking and Scoping',
    description:
      'Turning a rough idea into a clear scope: defining requirements, deciding what belongs in the MVP and how success is measured. Applied to PaySplit, a fintech income allocation product.',
    Icon: FiTarget,
    exampleProjectId: 'paysplit',
    exampleAriaLabel: 'See an example: PaySplit case study',
  },
  {
    title: 'Project Planning and Delivery',
    description:
      'Breaking work into tasks and milestones, tracking dependencies and coordinating contributors, so a project keeps moving from first brief to live product.',
    Icon: FiCheckSquare,
    exampleProjectId: 'st-john-mary-vianney',
  },
  {
    title: 'Frontend Development',
    description:
      'Responsive interfaces built with React, TypeScript and careful attention to motion, accessibility and detail.',
    Icon: FiCode,
  },
  {
    title: 'Backend and API Development',
    description:
      'Python and FastAPI services with clear routes, validation and data contracts that frontends can rely on.',
    Icon: FiServer,
  },
  {
    title: 'AI Integration',
    description:
      'Gemini powered features with structured responses, sensible prompts and guardrails around generated output.',
    Icon: FiCpu,
  },
  {
    title: 'UI/UX Design',
    description:
      'Flows, layouts and interface systems that make a product easy to understand and pleasant to use.',
    Icon: FiPenTool,
  },
  {
    title: 'Secure Development',
    description:
      'Authentication, input validation and safer API behaviour considered from the first build, not added at the end.',
    Icon: FiShield,
  },
  {
    title: 'Deployment and Maintenance',
    description:
      'Production builds on Vercel and Netlify, with checks, fixes and improvements after launch.',
    Icon: FiUploadCloud,
  },
]

interface ServicesProps {
  onNavigate: (id: string) => void
}

function Services({ onNavigate }: ServicesProps) {
  const scope = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-service-card]')
      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      if (reduceMotion) {
        gsap.set(cards, { opacity: 1, y: 0 })
        return
      }

      gsap.from(cards, {
        y: 34,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: scope.current,
          start: 'top 72%',
          once: true,
        },
      })

      const refresh = gsap.delayedCall(0.7, () => ScrollTrigger.refresh())
      return () => {
        refresh.kill()
      }
    },
    { scope },
  )

  return (
    <PageShell>
      <section
        ref={scope}
        id="page-services"
        tabIndex={-1}
        aria-labelledby="services-heading"
      >
        <p className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" />
          03 / Services
        </p>

        <h2
          id="services-heading"
          className="mt-5 max-w-[700px] text-balance text-[clamp(44px,7vw,84px)] leading-[0.96] tracking-[-0.058em] text-ink"
        >
          My Services
        </h2>

        <p className="mt-4 max-w-[560px] text-[clamp(18px,2.4vw,24px)] leading-[1.5] text-lavender">
          What I can do for you
        </p>

        <p className="mt-5 max-w-[520px] text-sm leading-[1.8] text-ink-muted">
          From the first idea to the deployed product, I work across the parts
          that make software useful, secure and dependable: product thinking,
          planning, development and delivery.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(
            ({ title, description, Icon, exampleProjectId, exampleAriaLabel }, i) => (
            <article
              key={title}
              data-service-card
              className="group relative flex min-h-[230px] flex-col rounded-2xl border border-line bg-surface/70 p-6 backdrop-blur-md transition-[transform,border-color,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:border-lavender/35 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.85),0_0_32px_rgba(181,106,245,0.1)] motion-reduce:transform-none"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[9px] uppercase tracking-label text-lavender/80">
                  S / {String(i + 1).padStart(2, '0')}
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-9 place-items-center rounded-full border border-line bg-midnight/40 text-lilac transition-[color,border-color] duration-300 group-hover:border-lavender/40 group-hover:text-lavender"
                >
                  <Icon className="size-4" />
                </span>
              </div>

              <h3 className="mt-8 text-xl leading-[1.15] tracking-[-0.04em] text-ink">
                {title}
              </h3>

              <p className="mt-3 text-[13.5px] leading-[1.75] text-ink-muted">
                {description}
              </p>

              {exampleProjectId ? (
                <a
                  href={`#projects/${exampleProjectId}`}
                  onClick={(event) => {
                    event.preventDefault()
                    onNavigate(`projects/${exampleProjectId}`)
                  }}
                  aria-label={
                    exampleAriaLabel ?? 'See an example: St John Mary Vianney'
                  }
                  className="mt-auto pt-6 text-sm text-subtle transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:text-lavender"
                >
                  ↳
                </a>
              ) : (
                <span
                  aria-hidden="true"
                  className="mt-auto pt-6 text-sm text-subtle transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:text-lavender"
                >
                  ↳
                </span>
              )}
            </article>
            ),
          )}
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-[clamp(24px,3vw,32px)] leading-[1.1] tracking-[-0.045em] text-ink">
              Have a project in mind?
            </h3>
            <p className="mt-2 max-w-[420px] text-sm leading-[1.8] text-ink-muted">
              Tell me what you are building and where you need help.
            </p>
          </div>

          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault()
              onNavigate('contact')
            }}
            data-float="true"
            className="group inline-flex shrink-0 items-center gap-4 rounded-full bg-fuchsia px-6 py-3.5 text-[12px] font-bold text-midnight transition-[background-color,box-shadow] duration-300 hover:shadow-[0_0_34px_rgba(242,10,191,0.35)]"
          >
            Start a conversation
            <span
              aria-hidden="true"
              className="text-base transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </a>
        </div>
      </section>
    </PageShell>
  )
}

export default Services
