import { FiArrowUpRight, FiExternalLink, FiGithub } from 'react-icons/fi'
import { deriveProjectStatus, type Project } from '../data/projects'
import ProjectScreenshot from './ProjectScreenshot'
import StatusBadge from './StatusBadge'
import TechTag from './TechTag'

interface ProjectCardProps {
  project: Project
  ordinal: number
  onNavigate: (id: string) => void
}

function getHostname(href?: string) {
  if (!href) return null

  try {
    return new URL(href).hostname.replace(/^www\./, '')
  } catch {
    return null
  }
}

const ACTION_CLASS =
  'inline-flex items-center gap-2 rounded-full border border-lavender/45 bg-lavender/10 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-lilac transition-[border-color,background-color,box-shadow,color] duration-300 hover:border-lavender hover:bg-lavender/15 hover:text-lilac hover:shadow-glow-soft'

function ProjectCard({ project, ordinal, onNavigate }: ProjectCardProps) {
  const projectCode = `PRJ-${String(ordinal + 1).padStart(3, '0')}`
  const liveHref = project.link?.href
  const liveLabel = project.link?.label
  const domain = getHostname(liveHref)
  const status = deriveProjectStatus(project)
  const hasFooter = Boolean(project.date || liveHref || project.repoUrl)
  const titleId = `project-title-${project.id}`

  return (
    <article
      aria-labelledby={titleId}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/85 shadow-window backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:border-lavender/40 hover:shadow-[0_35px_90px_-35px_rgba(0,0,0,0.9),0_0_45px_rgba(181,106,245,0.14)] motion-reduce:transform-none motion-reduce:transition-none"
    >
      {/* Window title bar */}
      <div className="flex items-center gap-4 border-b border-line bg-midnight-alt/90 px-4 py-3">
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#B57C7C]" />
          <span className="size-2.5 rounded-full bg-[#D3A46A]" />
          <span className="size-2.5 rounded-full bg-[#C9A6D2]" />
        </span>
        <span className="min-w-0 truncate font-mono text-[10px] tracking-[0.06em] text-subtle transition-colors duration-300 group-hover:text-ink-muted">
          {project.windowTitle ?? domain ?? 'local build, not deployed'}
        </span>
        <span
          aria-hidden="true"
          className="ml-auto hidden font-mono text-[8px] uppercase tracking-label text-subtle/70 sm:inline"
        >
          {projectCode}
        </span>
      </div>

      {/* Preview: full card width, whole screenshot visible */}
      <div className="border-b border-line">
        <ProjectScreenshot project={project} />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[10px] uppercase tracking-label text-subtle">
              {projectCode}
            </span>
            <StatusBadge status={status} />
          </div>

          <h3
            id={titleId}
            className="mt-5 text-[clamp(28px,3.4vw,40px)] leading-[1.04] tracking-[-0.045em] text-ink"
          >
            {project.title}
          </h3>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[9px] uppercase tracking-[0.1em] text-subtle">
            <span className="inline-flex rounded-full border border-[rgba(181,106,245,0.45)] bg-[linear-gradient(135deg,rgba(181,106,245,0.24),rgba(181,106,245,0.06))] px-2.5 py-1 text-lilac">
              {project.role}
            </span>
            <span aria-hidden="true" className="text-line">
              /
            </span>
            <span>{project.categoryLabel}</span>
          </div>

          <p className="mt-5 max-w-[54ch] text-sm leading-[1.8] text-ink-muted">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <TechTag key={tag}>{tag}</TechTag>
            ))}
          </div>

          {project.note ? (
            <p className="mt-5 border-l border-line pl-3 text-[11px] leading-[1.7] text-subtle">
              {project.note}
            </p>
          ) : null}

          <div className="mt-6">
            <a
              href={`#projects/${project.id}`}
              onClick={(event) => {
                event.preventDefault()
                onNavigate(`projects/${project.id}`)
              }}
              data-float="true"
              aria-label={`Read project: ${project.title}`}
              className="group/link inline-flex items-center gap-2 py-1 font-mono text-[10px] uppercase tracking-label text-lavender transition-colors duration-300 hover:text-lilac"
            >
              Read project
              <FiArrowUpRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              />
            </a>
          </div>

          {hasFooter ? (
            <div className="mt-auto">
              <div className="mt-7 border-t border-line pt-5">
                <div
                  className={`flex flex-wrap items-center gap-3 ${
                    project.date ? 'justify-between' : 'justify-end'
                  }`}
                >
                  {project.date ? (
                    <span className="font-mono text-[10px] tracking-[0.06em] text-subtle">
                      {project.date}
                    </span>
                  ) : null}

                  <div className="flex flex-wrap items-center gap-2">
                    {liveHref ? (
                      <a
                        href={liveHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-float="true"
                        aria-label={liveLabel ?? `Live site: ${project.title}`}
                        className={ACTION_CLASS}
                      >
                        <FiExternalLink aria-hidden="true" className="size-3.5" />
                        Live
                      </a>
                    ) : null}

                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-float="true"
                        aria-label={`Repository: ${project.title}`}
                        className={ACTION_CLASS}
                      >
                        <FiGithub aria-hidden="true" className="size-3.5" />
                        Repo
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          ) : null}
      </div>
    </article>
  )
}

export default ProjectCard
