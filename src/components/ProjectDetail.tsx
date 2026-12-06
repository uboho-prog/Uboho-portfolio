import {
  FiArrowLeft,
  FiArrowRight,
  FiExternalLink,
  FiGithub,
} from 'react-icons/fi'
import {
  deriveProjectStatus,
  type Project,
} from '../data/projects'
import PageShell from './PageShell'
import ProjectScreenshot from './ProjectScreenshot'
import StatusBadge from './StatusBadge'
import TechTag from './TechTag'

interface ProjectDetailProps {
  project: Project
  previous?: Project
  next?: Project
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

const LIVE_CLASS =
  'inline-flex items-center gap-2 rounded-full border border-lavender/45 bg-lavender/10 px-5 py-2.5 font-mono text-[9px] uppercase tracking-[0.12em] text-lilac transition-[border-color,background-color,box-shadow,color] duration-300 hover:border-lavender hover:bg-lavender/15 hover:shadow-glow-soft'

const REPO_CLASS =
  'inline-flex items-center gap-2 rounded-full border border-lavender/45 bg-lavender/10 px-5 py-2.5 font-mono text-[9px] uppercase tracking-[0.12em] text-lilac transition-[border-color,background-color,box-shadow,color] duration-300 hover:border-lavender hover:bg-lavender/15 hover:shadow-glow-soft'

function ProjectDetail({
  project,
  previous,
  next,
  onNavigate,
}: ProjectDetailProps) {
  const projectCode = `PRJ-${String(project.index).padStart(3, '0')}`
  const status = deriveProjectStatus(project)
  const domain = getHostname(project.link?.href)
  const caseStudy = project.caseStudy
  const overviewParagraphs = caseStudy?.overview?.length
    ? caseStudy.overview
    : [project.description]
  const caseStudySections = [
    { title: 'Product thinking', paragraphs: caseStudy?.productThinking },
    { title: 'Planning and delivery', paragraphs: caseStudy?.planning },
    { title: 'Technical implementation', paragraphs: caseStudy?.implementation },
    { title: 'Outcome and learnings', paragraphs: caseStudy?.outcome },
  ].filter(
    (section): section is { title: string; paragraphs: string[] } =>
      Boolean(section.paragraphs?.length),
  )
  const technologies = project.technologies ?? project.tags
  const hasLinks = Boolean(project.link?.href || project.repoUrl)

  const go = (event: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    event.preventDefault()
    onNavigate(target)
  }

  return (
    <PageShell>
      <section
        id="page-project-detail"
        tabIndex={-1}
        aria-labelledby="project-detail-heading"
        className="pt-2"
      >
        <a
          href="#projects"
          onClick={(event) => go(event, 'projects')}
          data-float="true"
          className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-label text-ink-muted transition-colors duration-300 hover:text-lavender"
        >
          <FiArrowLeft aria-hidden="true" className="size-3.5" />
          Back to projects
        </a>

        <header className="mt-8 border-b border-line pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-label text-subtle">
              {projectCode}
            </span>
            <StatusBadge status={status} />
            {project.date ? (
              <span className="font-mono text-[10px] tracking-[0.06em] text-subtle">
                {project.date}
              </span>
            ) : null}
          </div>

          <h1
            id="project-detail-heading"
            className="mt-5 max-w-[900px] text-balance text-[clamp(42px,7vw,84px)] leading-[0.96] tracking-[-0.058em] text-ink"
          >
            {project.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[9px] uppercase tracking-[0.1em] text-subtle">
            <span className="inline-flex rounded-full border border-[rgba(181,106,245,0.45)] bg-[linear-gradient(135deg,rgba(181,106,245,0.24),rgba(181,106,245,0.06))] px-2.5 py-1 text-lilac">
              {project.role}
            </span>
            <span aria-hidden="true" className="text-line">
              /
            </span>
            <span>{project.categoryLabel}</span>
          </div>
        </header>

        <div className="group mt-10 overflow-hidden rounded-2xl border border-line bg-midnight shadow-window">
          <div className="flex items-center gap-4 border-b border-line bg-midnight-alt/90 px-4 py-3">
            <span className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-[#B57C7C]" />
              <span className="size-2.5 rounded-full bg-[#D3A46A]" />
              <span className="size-2.5 rounded-full bg-[#C9A6D2]" />
            </span>
            <span className="min-w-0 truncate font-mono text-[10px] tracking-[0.06em] text-subtle">
              {domain ?? 'local build, not deployed'}
            </span>
            <span
              aria-hidden="true"
              className="ml-auto hidden font-mono text-[8px] uppercase tracking-label text-subtle/70 sm:inline"
            >
              {projectCode}
            </span>
          </div>
          <ProjectScreenshot project={project} />
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-label text-lavender/80">
              Project overview
            </p>
            <div className="mt-4 space-y-4">
              {overviewParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-[54ch] text-[16px] leading-[1.85] text-ink-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            {caseStudySections.map((section) => (
              <section key={section.title}>
                <h2 className="text-[clamp(22px,2.6vw,30px)] leading-[1.15] tracking-[-0.04em] text-ink">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="max-w-[62ch] text-[14.5px] leading-[1.85] text-ink-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-8">
          <p className="font-mono text-[9px] uppercase tracking-label text-lavender/80">
            Technologies and tools
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <TechTag key={technology}>{technology}</TechTag>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-line pt-8">
          <p className="font-mono text-[9px] uppercase tracking-label text-lavender/80">
            Explore the project
          </p>
          {hasLinks ? (
            <div className="mt-4 flex flex-wrap gap-3">
              {project.link?.href ? (
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-float="true"
                  className={LIVE_CLASS}
                >
                  <FiExternalLink aria-hidden="true" className="size-3.5" />
                  {project.exploreLabel ?? project.link.label}
                </a>
              ) : null}

              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-float="true"
                  className={REPO_CLASS}
                >
                  <FiGithub aria-hidden="true" className="size-3.5" />
                  Repository
                </a>
              ) : null}
            </div>
          ) : (
            <p className="mt-4 text-sm leading-[1.8] text-ink-muted">
              Links will be added when the project is ready to share.
            </p>
          )}
        </div>

        <p className="mt-12 border-t border-line pt-8 text-sm leading-[1.8] text-ink-muted">
          Uboho Akpanitiat is a software developer based in Lagos, Nigeria. This
          entry is part of the project portfolio.
        </p>

        {previous || next ? (
          <nav
            aria-label="Project navigation"
            className="mt-10 grid gap-4 border-t border-line pt-8 sm:grid-cols-2"
          >
            {previous ? (
              <a
                href={`#projects/${previous.id}`}
                onClick={(event) => go(event, `projects/${previous.id}`)}
                data-float="true"
                className="group flex flex-col rounded-xl border border-line bg-surface/60 p-5 transition-colors duration-300 hover:border-lavender/40"
              >
                <span className="font-mono text-[8px] uppercase tracking-label text-subtle">
                  Previous project
                </span>
                <span className="mt-2 flex items-center gap-2 text-lg leading-[1.2] tracking-[-0.03em] text-ink transition-colors duration-300 group-hover:text-lavender">
                  <FiArrowLeft aria-hidden="true" className="size-4 shrink-0" />
                  {previous.title}
                </span>
              </a>
            ) : (
              <span aria-hidden="true" />
            )}

            {next ? (
              <a
                href={`#projects/${next.id}`}
                onClick={(event) => go(event, `projects/${next.id}`)}
                data-float="true"
                className="group flex flex-col rounded-xl border border-line bg-surface/60 p-5 transition-colors duration-300 hover:border-lavender/40 sm:text-right"
              >
                <span className="font-mono text-[8px] uppercase tracking-label text-subtle">
                  Next project
                </span>
                <span className="mt-2 flex items-center gap-2 text-lg leading-[1.2] tracking-[-0.03em] text-ink transition-colors duration-300 group-hover:text-lavender sm:justify-end">
                  {next.title}
                  <FiArrowRight aria-hidden="true" className="size-4 shrink-0" />
                </span>
              </a>
            ) : null}
          </nav>
        ) : null}
      </section>
    </PageShell>
  )
}

export default ProjectDetail
