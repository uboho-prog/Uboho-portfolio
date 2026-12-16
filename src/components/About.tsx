import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { FiCheck, FiCopy, FiDownload } from 'react-icons/fi'
import { DEPLOYED_PROJECT_COUNT } from '../data/projects'
import { PROFILE } from '../data/profile'
import PageShell from './PageShell'
import WorldMap from './WorldMap'

gsap.registerPlugin(ScrollTrigger)

const ABOUT_PARAGRAPHS = [
  'I work across product management, AI-native software engineering and cybersecurity, bringing together the ability to understand problems, shape product solutions and build the technology needed to deliver them.',
  'My approach to product management begins with understanding the problem, identifying who the product serves, defining requirements and deciding which features matter most. I think carefully about product scope, prioritisation and trade-offs, translating ideas into practical solutions that address real needs. Projects such as PaySplit have given me the opportunity to apply these principles through product requirements, MVP planning, feature prioritisation and success metrics.',
  'I also approach project delivery with an emphasis on planning and execution. I break work into manageable tasks, establish milestones, consider technical dependencies and organise the steps needed to move a project forward. When working with other contributors, I value clear communication, shared understanding and steady progress.',
  'My hands-on experience spans frontend development, API integration, backend workflows and AI-powered applications. This technical foundation helps me understand not only what a product should do, but also the technical considerations involved in building and delivering it reliably.',
  'On the intelligent side, I explore how AI can make products genuinely more useful, from structured model responses to features that guide people through tasks and decisions. For me, the value is not in the model alone, but in how thoughtfully it is integrated into a product people can depend on.',
  'On the security side, I am developing my understanding of authentication, data privacy and safer system behaviour. I believe security should be considered from the beginning of product development, rather than treated as an afterthought.',
  'I learn by building, testing, investigating problems and contributing to projects beyond my own. My goal is to create meaningful digital products by combining thoughtful product decisions, capable engineering and responsible execution.',
]

const OPEN_TO = ['Freelance', 'Internship', 'Full-time']

function About() {
  const scope = useRef<HTMLElement>(null)
  const [copied, setCopied] = useState(false)
  const copyTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current)
    }
  }, [])

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      const counters = gsap.utils.toArray<HTMLElement>(
        '[data-count]',
        scope.current,
      )

      const marker = scope.current?.querySelector<SVGGElement>(
        '[data-map-marker]',
      )

      if (reduceMotion) {
        counters.forEach((element) => {
          element.textContent = `${element.dataset.count ?? '0'}${
            element.dataset.suffix ?? ''
          }`
        })
        return
      }

      counters.forEach((element) => {
        const target = Number(element.dataset.count ?? 0)
        const suffix = element.dataset.suffix ?? ''
        const state = { value: 0 }

        gsap.to(state, {
          value: target,
          duration: 1.3,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            element.textContent = `${Math.round(state.value)}${suffix}`
          },
          onComplete: () => {
            element.textContent = `${target}${suffix}`
          },
        })
      })

      if (marker) {
        gsap.to(marker, {
          scale: 1.14,
          opacity: 0.72,
          svgOrigin: '183.4 83.5',
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      }

      const refresh = gsap.delayedCall(0.8, () => ScrollTrigger.refresh())
      return () => {
        refresh.kill()
      }
    },
    { scope },
  )

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
    } catch {
      const field = document.createElement('textarea')
      field.value = PROFILE.email
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      document.execCommand('copy')
      document.body.removeChild(field)
      setCopied(true)
    }

    if (copyTimer.current) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopied(false), 2200)
  }

  return (
    <PageShell>
      <section
        ref={scope}
        id="page-about"
        tabIndex={-1}
        aria-labelledby="about-heading"
        className="pt-2"
      >
        <p className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" />
          02 / <span className="font-bold">About</span>
        </p>

        <h2
          id="about-heading"
          className="mt-5 max-w-[760px] text-balance text-[clamp(26px,3vw,36px)] leading-[1.08] tracking-[-0.045em] text-ink"
        >
          Building intelligent systems,
          <br />
          <em>securing what matters</em>
        </h2>

        <div className="mt-14 grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="relative">
            <aside className="relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface/70 p-5 backdrop-blur-md sm:p-6">
              <div
                aria-hidden="true"
                className="dot-field absolute inset-0 opacity-[0.1] [mask-image:radial-gradient(circle_at_30%_20%,black,transparent_72%)]"
              />

              <div className="relative flex items-start justify-between gap-4 font-mono text-[8px] uppercase tracking-label text-subtle">
                <span>Profile / 001</span>
                <span
                  aria-hidden="true"
                  className="font-display text-base leading-none tracking-[-0.08em] text-fuchsia"
                >
                  U<span className="text-lavender">B</span>
                </span>
              </div>

              <div className="relative mt-6">
                <p className="font-mono text-[8px] font-bold uppercase tracking-label text-subtle">
                  Name
                </p>
                <h3 className="mt-1.5 text-[clamp(22px,2.7vw,28px)] leading-[1.05] tracking-[-0.045em] text-ink">
                  {PROFILE.name}
                </h3>
                <p className="mt-2 font-mono text-[8px] font-bold uppercase tracking-label text-lavender/80">
                  <span className="whitespace-nowrap">
                    AI-Native Software Engineering
                    <span aria-hidden="true"> x</span>
                  </span>{' '}
                  <span className="whitespace-nowrap">
                    Cybersecurity
                    <span aria-hidden="true"> x</span>
                  </span>{' '}
                  <span className="whitespace-nowrap">Product Management</span>
                </p>
              </div>

              <div className="relative mt-5 space-y-4 border-t border-line pt-5">
                <div>
                  <p className="font-mono text-[8px] font-bold uppercase tracking-label text-subtle">
                    Email
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      data-float
                      className="break-all text-[12px] text-ink transition-colors duration-300 hover:text-lavender"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      data-float
                      aria-label={
                        copied
                          ? 'Email address copied'
                          : `Copy email address ${PROFILE.email}`
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-line px-2 py-1 font-mono text-[8px] uppercase tracking-label text-subtle transition-[color,border-color,background-color] duration-300 hover:border-lavender/45 hover:bg-lavender/10 hover:text-lilac"
                    >
                      {copied ? (
                        <FiCheck aria-hidden="true" className="size-3" />
                      ) : (
                        <FiCopy aria-hidden="true" className="size-3" />
                      )}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[8px] uppercase tracking-label text-subtle">
                    Location
                  </p>
                  <p className="mt-1.5 text-[12px] text-ink">
                    {PROFILE.location}
                  </p>
                </div>
              </div>

              <a
                href="/Uboho-Akpanitiat-CV.pdf"
                download
                data-float
                className="relative mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-transparent bg-fuchsia px-4 py-2.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-midnight transition-[box-shadow,filter] duration-300 hover:brightness-110 hover:shadow-glow-fuchsia"
              >
                <FiDownload aria-hidden="true" className="size-3.5" />
                Download CV
              </a>
            </aside>

            <WorldMap />
          </div>

          <div className="rounded-2xl border border-[rgba(181,106,245,0.28)] bg-[linear-gradient(135deg,rgba(181,106,245,0.18),rgba(23,21,37,0.96)_58%)] p-7 backdrop-blur-md sm:p-9">
            <p className="font-mono text-[12px] font-bold uppercase tracking-label text-lavender">
              about
            </p>
            <div className="mt-6 space-y-5">
              {ABOUT_PARAGRAPHS.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-[62ch] text-[14.5px] font-semibold leading-[1.9] text-ink"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-surface/70 backdrop-blur-md">
          <div className="grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="p-5 sm:p-6">
              <p className="font-mono text-[9px] font-bold uppercase tracking-label text-subtle">
                Experience
              </p>
              <p className="mt-3 font-display text-[clamp(30px,4vw,42px)] leading-none tracking-[-0.06em] text-lilac">
                <span data-count="1" data-suffix={'\u00A0yr'}>
                  1&nbsp;yr
                </span>
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">
                Building and shipping projects across frontend, APIs and AI.
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <p className="font-mono text-[9px] font-bold uppercase tracking-label text-subtle">
                Projects built
              </p>
              <p className="mt-3 font-display text-[clamp(30px,4vw,42px)] leading-none tracking-[-0.06em] text-lilac">
                <span data-count={DEPLOYED_PROJECT_COUNT}>
                  {DEPLOYED_PROJECT_COUNT}
                </span>
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">
                Apps, tools and experiments I have designed and shipped.
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <p className="font-mono text-[9px] font-bold uppercase tracking-label text-subtle">
                Open to
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {OPEN_TO.map((role) => (
                  <span
                    key={role}
                    className="inline-flex items-center rounded-full border border-fuchsia/40 bg-fuchsia px-2.5 py-1 font-mono text-[9px] uppercase tracking-label text-midnight transition-[filter,box-shadow] duration-300 hover:brightness-110 hover:shadow-glow-fuchsia"
                  >
                    {role}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">
                Freelance builds, internships and full-time product teams.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}

export default About
