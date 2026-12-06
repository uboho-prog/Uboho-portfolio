import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { SKILL_CATEGORIES } from '../data/skills'
import PageShell from './PageShell'
import SectionHeading from './SectionHeading'
import SkillIcon from './SkillIcon'

gsap.registerPlugin(ScrollTrigger)

function Skills() {
  const scope = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-skill-card]')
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
        id="page-skills"
        tabIndex={-1}
        aria-labelledby="skills-heading"
      >
        <SectionHeading
          eyebrow="06 / Skills"
          headingId="skills-heading"
          title={
            <>
              Tools I build
              <br />
              <em>and ship with</em>
            </>
          }
          note="Languages, frameworks, AI models, deployment tools and delivery practices I have used in real projects."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <article
              key={category.id}
              data-skill-card
              className="group relative flex flex-col rounded-2xl border border-line bg-surface/70 p-6 backdrop-blur-md transition-[transform,border-color,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:border-lavender/35 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.85),0_0_32px_rgba(181,106,245,0.1)] motion-reduce:transform-none"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[9px] uppercase tracking-label text-lavender/80">
                  {category.index}
                </span>
                <span
                  aria-hidden="true"
                  className="font-display text-lg leading-none text-subtle transition-colors duration-300 group-hover:text-lavender/80"
                >
                  {category.icon}
                </span>
              </div>

              <h3 className="mt-7 text-2xl leading-[1.1] tracking-[-0.04em] text-ink">
                {category.title}
              </h3>

              <ul className="mt-6 flex list-none flex-wrap gap-2 p-0">
                {category.items.map((entry) => {
                  const item =
                    typeof entry === 'string' ? { name: entry } : entry

                  return (
                    <li
                      key={item.name}
                      className={item.note ? 'w-full' : undefined}
                    >
                      {item.note ? (
                        <span className="group/skill flex w-full items-start gap-3 rounded-xl border border-line bg-midnight/40 px-3 py-2.5 transition-[color,border-color] duration-300 hover:border-lavender/45">
                          <SkillIcon
                            name={item.name}
                            className="mt-0.5 size-4 shrink-0 text-lilac/60 transition-[color,filter] duration-300 group-hover/skill:text-lavender group-hover/skill:drop-shadow-[0_0_6px_rgba(181,106,245,0.55)]"
                          />
                          <span className="min-w-0">
                            <span className="block text-[11px] leading-none text-ink-muted transition-colors duration-300 group-hover/skill:text-lilac">
                              {item.name}
                            </span>
                            <span className="mt-1.5 block text-[9px] leading-[1.6] text-subtle">
                              {item.note}
                            </span>
                          </span>
                        </span>
                      ) : (
                        <span className="group/skill inline-flex items-center gap-2 rounded-full border border-line bg-midnight/40 px-3 py-1.5 text-[11px] leading-none text-ink-muted transition-[color,border-color] duration-300 hover:border-lavender/45 hover:text-lilac">
                          <SkillIcon
                            name={item.name}
                            className="size-3.5 shrink-0 text-lilac/60 transition-[color,filter] duration-300 group-hover/skill:text-lavender group-hover/skill:drop-shadow-[0_0_6px_rgba(181,106,245,0.55)]"
                          />
                          {item.name}
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  )
}

export default Skills
