import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  PROJECTS,
  PROJECT_FILTERS,
  type ProjectFilter,
} from '../data/projects'
import PageShell from './PageShell'
import ProjectCard from './ProjectCard'
import SectionHeading from './SectionHeading'

gsap.registerPlugin(ScrollTrigger)

const filterCount = (filter: ProjectFilter['id']) =>
  filter === 'all'
    ? PROJECTS.length
    : PROJECTS.filter((project) => project.categories.includes(filter)).length

function Projects({ onNavigate }: { onNavigate: (id: string) => void }) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter['id']>('all')
  const scope = useRef<HTMLElement>(null)

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter))

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-project-card]')
      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      if (reduceMotion) {
        gsap.set(cards, { opacity: 1, y: 0, scale: 1 })
        return
      }

      cards.forEach((card) => {
        gsap.from(card, {
          y: 40,
          opacity: 0,
          scale: 0.985,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            once: true,
          },
        })
      })

      const refresh = gsap.delayedCall(0.7, () => ScrollTrigger.refresh())
      return () => {
        refresh.kill()
      }
    },
    { scope, dependencies: [activeFilter] },
  )

  return (
    <PageShell alternate>
      <section
        ref={scope}
        id="page-projects"
        tabIndex={-1}
        aria-labelledby="projects-heading"
      >
        <SectionHeading
          eyebrow="Featured Projects"
          headingId="projects-heading"
          title={
            <>
              Built for
              <br />
              <em>real use</em>
            </>
          }
          note="A focused archive of deployed products and in-progress experiments across AI-native software engineering, cybersecurity and product management."
        />

        <div
          role="group"
          aria-label="Filter projects"
          className="mb-9 flex flex-wrap gap-2 border-b border-line pb-5"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id

            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors duration-300 ${
                  isActive
                    ? 'border-fuchsia/50 bg-fuchsia/10 text-fuchsia'
                    : 'border-transparent text-subtle hover:border-line hover:text-lilac'
                }`}
              >
                {filter.label}
                <span aria-hidden="true" className="text-[8px] opacity-70">
                  {String(filterCount(filter.id)).padStart(2, '0')}
                </span>
              </button>
            )
          })}
        </div>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
          {visibleProjects.map((project) => {
            const ordinal = PROJECTS.findIndex(
              (entry) => entry.id === project.id,
            )

            return (
              <div key={project.id} data-project-card className="h-full">
                <ProjectCard
                  project={project}
                  ordinal={ordinal}
                  onNavigate={onNavigate}
                />
              </div>
            )
          })}
        </div>

        <p className="mt-10 font-mono text-[9px] uppercase leading-loose tracking-[0.08em] text-subtle">
          More experiments, lab notes and case studies will be added as they
          mature.{' '}
          <span aria-hidden="true" className="text-lavender">
            ↗
          </span>
        </p>
      </section>
    </PageShell>
  )
}

export default Projects
