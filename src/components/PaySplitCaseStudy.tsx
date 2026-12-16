import { Fragment, type MouseEvent, type ReactNode } from 'react'
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiGithub,
} from 'react-icons/fi'
import { PROJECT_PORTFOLIO_NOTE } from '../data/profile'
import { deriveProjectStatus, type Project } from '../data/projects'
import {
  PAYSPLIT_CAPABILITIES,
  PAYSPLIT_DECISIONS,
  PAYSPLIT_DELIVERABLES,
  PAYSPLIT_KPIS,
  PAYSPLIT_LEARNINGS,
  PAYSPLIT_MVP_DEFERRED,
  PAYSPLIT_MVP_INCLUDED,
  PAYSPLIT_NORTH_STAR,
  PAYSPLIT_OVERVIEW,
  PAYSPLIT_PRIORITY_ROWS,
  PAYSPLIT_PROBLEM,
  PAYSPLIT_PROPOSED_SOLUTION,
  PAYSPLIT_REPO_URL,
  PAYSPLIT_RISKS,
  PAYSPLIT_ROLE_CONTRIBUTIONS,
  PAYSPLIT_TARGET_USERS,
  PAYSPLIT_WORKFLOW,
} from '../data/paysplit'
import PageShell from './PageShell'
import ProjectScreenshot from './ProjectScreenshot'
import StatusBadge from './StatusBadge'
import TechTag from './TechTag'

interface PaySplitCaseStudyProps {
  project: Project
  previous?: Project
  next?: Project
  onNavigate: (id: string) => void
}

const SECTIONS = [
  { id: 'paysplit-overview', number: '01', label: 'Project overview' },
  { id: 'paysplit-problem', number: '02', label: 'Problem statement' },
  { id: 'paysplit-solution', number: '03', label: 'Proposed solution' },
  { id: 'paysplit-users', number: '04', label: 'Target users' },
  { id: 'paysplit-capabilities', number: '05', label: 'Core product capabilities' },
  { id: 'paysplit-mvp', number: '06', label: 'MVP scope and prioritisation' },
  { id: 'paysplit-decisions', number: '07', label: 'Product decisions and trade-offs' },
  { id: 'paysplit-metrics', number: '08', label: 'North Star Metric and KPIs' },
  { id: 'paysplit-risks', number: '09', label: 'Product risks and considerations' },
  { id: 'paysplit-role', number: '10', label: 'My role and contributions' },
  { id: 'paysplit-deliverables', number: '11', label: 'Project deliverables' },
  { id: 'paysplit-learnings', number: '12', label: 'Key product management learnings' },
]

const REPO_CLASS =
  'inline-flex items-center gap-2 rounded-full border border-lavender/45 bg-lavender/10 px-5 py-2.5 font-mono text-[9px] uppercase tracking-[0.12em] text-lilac transition-[border-color,background-color,box-shadow,color] duration-300 hover:border-lavender hover:bg-lavender/15 hover:shadow-glow-soft'

interface CaseSectionProps {
  id: string
  number: string
  title: string
  children: ReactNode
}

function CaseSection({ id, number, title, children }: CaseSectionProps) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-line pt-10">
      <p className="font-mono text-[9px] uppercase tracking-label text-lavender/80">
        {number}
      </p>
      <h2 className="mt-3 max-w-[760px] text-balance text-[clamp(24px,3.1vw,36px)] leading-[1.1] tracking-[-0.045em] text-ink">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  )
}

function Paragraphs({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <div className={`space-y-3.5 ${className}`}>
      {items.map((paragraph) => (
        <p key={paragraph} className="max-w-[72ch] text-[14.5px] leading-[1.85] text-ink-muted">
          {paragraph}
        </p>
      ))}
    </div>
  )
}

interface DataTableProps {
  columns: string[]
  rows: Array<{ key: string; cells: string[] }>
  minWidthClass?: string
  firstColumnLabel?: string
}

function DataTable({
  columns,
  rows,
  minWidthClass = 'min-w-[720px]',
  firstColumnLabel = 'Feature',
}: DataTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-surface/60">
      <table className={`w-full ${minWidthClass} border-collapse text-left`}>
        <thead>
          <tr className="border-b border-line">
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="px-5 py-3.5 font-mono text-[9px] font-medium uppercase tracking-label text-lavender/80"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className="border-b border-line/70 align-top last:border-b-0">
              {row.cells.map((cell, index) =>
                index === 0 ? (
                  <th
                    key={`${row.key}-${firstColumnLabel}-${cell}`}
                    scope="row"
                    className="px-5 py-4 text-[13.5px] font-medium leading-[1.7] text-ink"
                  >
                    {cell}
                  </th>
                ) : (
                  <td
                    key={`${row.key}-${columns[index]}`}
                    className="px-5 py-4 text-[13px] leading-[1.75] text-ink-muted"
                  >
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function PaySplitWorkflow() {
  return (
    <div className="mt-7 rounded-2xl border border-line bg-surface/60 p-4 sm:p-6">
      <div className="flex flex-col items-stretch gap-2.5 md:flex-row md:items-stretch md:gap-2">
        {PAYSPLIT_WORKFLOW.map((step, index) => (
          <Fragment key={step.id}>
            <div className="min-w-0 flex-1 rounded-xl border border-line bg-midnight/60 p-4">
              <span className="font-mono text-[9px] uppercase tracking-label text-lavender/80">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="mt-2 text-[13.5px] font-semibold leading-[1.35] text-ink">
                {step.title}
              </p>
              <p className="mt-2 text-[11.5px] leading-[1.65] text-ink-muted">
                {step.description}
              </p>
            </div>
            {index < PAYSPLIT_WORKFLOW.length - 1 ? (
              <span
                aria-hidden="true"
                className="flex items-center justify-center font-mono text-[13px] leading-none text-lavender/70"
              >
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </span>
            ) : null}
          </Fragment>
        ))}
      </div>

      <div className="mt-4 flex items-start gap-3 rounded-xl border border-dashed border-lavender/35 bg-lavender/5 px-4 py-3">
        <span aria-hidden="true" className="mt-0.5 font-mono text-[10px] text-lavender">
          !
        </span>
        <p className="text-[12.5px] leading-[1.75] text-ink-muted">
          <span className="font-semibold text-lilac">Expected payday:</span> used for
          reminders and detection context only. It is not salary detection and never
          triggers a distribution by itself.
        </p>
      </div>
    </div>
  )
}

function PaySplitCaseStudy({
  project,
  previous,
  next,
  onNavigate,
}: PaySplitCaseStudyProps) {
  const projectCode = `PRJ-${String(project.index).padStart(3, '0')}`
  const status = deriveProjectStatus(project)

  const go = (event: MouseEvent<HTMLAnchorElement>, target: string) => {
    event.preventDefault()
    onNavigate(target)
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (!element) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    element.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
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

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <TechTag key={tag}>{tag}</TechTag>
            ))}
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
              {project.windowTitle ?? 'local build, not deployed'}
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

        <nav aria-label="On this page" className="mt-10 border-t border-line pt-6">
          <p className="font-mono text-[9px] uppercase tracking-label text-lavender/80">
            On this page
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => scrollToSection(section.id)}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/60 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-muted transition-colors duration-300 hover:border-lavender/45 hover:text-lilac"
              >
                <span className="text-lavender/80">{section.number}</span>
                {section.label}
              </button>
            ))}
          </div>
        </nav>

        <div className="mt-12 space-y-14">
          <CaseSection id="paysplit-overview" number="01" title="Project overview">
            <Paragraphs items={PAYSPLIT_OVERVIEW} />
          </CaseSection>

          <CaseSection id="paysplit-problem" number="02" title="Problem statement">
            <Paragraphs items={PAYSPLIT_PROBLEM} />
          </CaseSection>

          <CaseSection id="paysplit-solution" number="03" title="Proposed solution">
            <Paragraphs items={PAYSPLIT_PROPOSED_SOLUTION} />
            <h3 className="mt-8 text-[clamp(18px,2.1vw,24px)] leading-[1.2] tracking-[-0.04em] text-ink">
              How the allocation workflow is intended to run
            </h3>
            <PaySplitWorkflow />
          </CaseSection>

          <CaseSection id="paysplit-users" number="04" title="Target users">
            <Paragraphs items={PAYSPLIT_TARGET_USERS} />
          </CaseSection>

          <CaseSection id="paysplit-capabilities" number="05" title="Core product capabilities">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PAYSPLIT_CAPABILITIES.map((capability, index) => (
                <article
                  key={capability.title}
                  className="flex flex-col rounded-2xl border border-line bg-surface/70 p-5"
                >
                  <span className="font-mono text-[9px] uppercase tracking-label text-lavender/80">
                    CAP / {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 text-xl leading-[1.15] tracking-[-0.04em] text-ink">
                    {capability.title}
                  </h3>
                  <ul className="mt-3.5 space-y-2.5">
                    {capability.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2 text-[13px] leading-[1.75] text-ink-muted"
                      >
                        <span aria-hidden="true" className="mt-0.5 text-lavender">
                          →
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </CaseSection>

          <CaseSection id="paysplit-mvp" number="06" title="MVP scope and prioritisation">
            <Paragraphs
              items={[
                'The initial MVP is scoped to the capabilities needed to configure and execute reliable income allocation, and to let users understand what happened to their income. The exclusions keep the initial scope focused and reduce unnecessary complexity before the core workflow is proven.',
              ]}
            />

            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-line bg-surface/70 p-5 sm:p-6">
                <p className="font-mono text-[9px] uppercase tracking-label text-lavender/80">
                  In the initial MVP
                </p>
                <ul className="mt-4 space-y-2.5">
                  {PAYSPLIT_MVP_INCLUDED.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-[13px] leading-[1.7] text-ink-muted"
                    >
                      <span aria-hidden="true" className="mt-0.5 text-lavender">
                        →
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-line bg-surface/60 p-5 sm:p-6">
                <p className="font-mono text-[9px] uppercase tracking-label text-lavender/80">
                  Deferred or excluded from the initial MVP
                </p>
                <ul className="mt-4 space-y-4">
                  {PAYSPLIT_MVP_DEFERRED.map((item) => (
                    <li key={item.label}>
                      <p className="text-[13px] font-medium leading-[1.6] text-ink">
                        {item.label}
                      </p>
                      <p className="mt-1 text-[12.5px] leading-[1.75] text-ink-muted">
                        {item.reason}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <h3 className="mt-10 text-[clamp(18px,2.1vw,24px)] leading-[1.2] tracking-[-0.04em] text-ink">
              Prioritisation table
            </h3>
            <p className="mt-2 max-w-[68ch] text-[13px] leading-[1.8] text-ink-muted">
              Priorities follow the MoSCoW classification in the Prioritization Matrix.
              Reasons below reflect the product logic of the case study rather than
              numeric scores or effort estimates.
            </p>
            <div className="mt-4">
              <DataTable
                columns={['Feature', 'Priority', 'Reason for prioritisation', 'MVP or later phase']}
                rows={PAYSPLIT_PRIORITY_ROWS.map((row) => ({
                  key: row.feature,
                  cells: [row.feature, row.priority, row.reason, row.phase],
                }))}
                minWidthClass="min-w-[860px]"
              />
            </div>
          </CaseSection>

          <CaseSection id="paysplit-decisions" number="07" title="Product decisions and trade-offs">
            <Paragraphs
              items={[
                'These decisions define how PaySplit handles money movement, user approval and scope. Each one starts from a product consideration and records the decision, the reason and the intended impact.',
              ]}
            />
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {PAYSPLIT_DECISIONS.map((decision, index) => (
                <article
                  key={decision.title}
                  className="rounded-2xl border border-line bg-surface/70 p-5 sm:p-6"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[9px] uppercase tracking-label text-lavender/80">
                      D / {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-xl leading-[1.15] tracking-[-0.04em] text-ink">
                      {decision.title}
                    </h3>
                  </div>
                  <dl className="mt-5 space-y-3.5">
                    {[
                      ['Consideration', decision.consideration],
                      ['Decision', decision.decision],
                      ['Reason', decision.reason],
                      ['Impact', decision.impact],
                    ].map(([label, text]) => (
                      <div key={label}>
                        <dt className="font-mono text-[8px] uppercase tracking-label text-lavender/80">
                          {label}
                        </dt>
                        <dd className="mt-1 text-[13px] leading-[1.75] text-ink-muted">
                          {text}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </CaseSection>

          <CaseSection id="paysplit-metrics" number="08" title="North Star Metric and KPIs">
            <div className="rounded-2xl border border-[rgba(181,106,245,0.28)] bg-[linear-gradient(135deg,rgba(181,106,245,0.18),rgba(23,21,37,0.96)_58%)] p-6 backdrop-blur-md sm:p-9">
              <p className="font-mono text-[10px] font-bold uppercase tracking-label text-lavender">
                North Star Metric
              </p>
              <p className="mt-4 max-w-[46ch] font-display text-[clamp(24px,3.4vw,40px)] leading-[1.14] tracking-[-0.045em] text-ink">
                {PAYSPLIT_NORTH_STAR}
              </p>
              <p className="mt-5 max-w-[68ch] text-[14px] leading-[1.85] text-ink-muted">
                It measures whether the product consistently delivers its primary value:
                completing the user’s approved allocation plan when an eligible salary
                cycle occurs. It focuses on the confirmed distribution outcome rather
                than on plan creation or a transfer being initiated.
              </p>
              <p className="mt-4 max-w-[68ch] text-[12.5px] leading-[1.75] text-subtle">
                Proposed success measure, not a measured outcome. No figures, targets or
                results are claimed.
              </p>
            </div>

            <h3 className="mt-8 text-[clamp(18px,2.1vw,24px)] leading-[1.2] tracking-[-0.04em] text-ink">
              Supporting KPI cards
            </h3>
            <p className="mt-2 max-w-[68ch] text-[13px] leading-[1.8] text-ink-muted">
              These are proposed success measures, not measured outcomes. They describe
              what the product would track to understand whether the core workflow is
              working.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PAYSPLIT_KPIS.map((kpi, index) => (
                <article
                  key={kpi.name}
                  className="flex flex-col rounded-2xl border border-line bg-surface/70 p-5"
                >
                  <span className="font-mono text-[9px] uppercase tracking-label text-lavender/80">
                    KPI / {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 text-lg leading-[1.2] tracking-[-0.035em] text-ink">
                    {kpi.name}
                  </h3>
                  <p className="mt-4 font-mono text-[8px] uppercase tracking-label text-subtle">
                    What it measures
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-[1.7] text-ink-muted">
                    {kpi.measures}
                  </p>
                  <p className="mt-3.5 font-mono text-[8px] uppercase tracking-label text-subtle">
                    Why it matters
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-[1.7] text-ink-muted">
                    {kpi.why}
                  </p>
                </article>
              ))}
            </div>
          </CaseSection>

          <CaseSection id="paysplit-risks" number="09" title="Product risks and considerations">
            <Paragraphs
              items={[
                'PaySplit involves sensitive financial activity and depends on reliable detection, verification and transaction handling. The product decisions below frame how each risk is addressed within the proposed product.',
              ]}
            />
            <div className="mt-5">
              <DataTable
                columns={['Risk', 'How the product decisions address it']}
                rows={PAYSPLIT_RISKS.map((row) => ({
                  key: row.risk,
                  cells: [row.risk, row.mitigation],
                }))}
                minWidthClass="min-w-[680px]"
              />
            </div>
          </CaseSection>

          <CaseSection id="paysplit-role" number="10" title="My role and contributions">
            <div className="rounded-2xl border border-line bg-surface/70 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex rounded-full border border-[rgba(181,106,245,0.45)] bg-[linear-gradient(135deg,rgba(181,106,245,0.24),rgba(181,106,245,0.06))] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-lilac">
                  Product Manager
                </span>
                <span className="font-mono text-[9px] uppercase tracking-label text-subtle">
                  Product planning project
                </span>
              </div>
              <p className="mt-5 max-w-[70ch] text-[14px] leading-[1.85] text-ink-muted">
                I worked on PaySplit as the Product Manager. My contribution was product
                thinking, requirements definition, product decisions, MVP scope,
                prioritisation, trade-offs, success measurement and risk framing.
                PaySplit is a proposed product and a product management case study, not a
                built or launched application.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {PAYSPLIT_ROLE_CONTRIBUTIONS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-line bg-midnight/40 px-3.5 py-2.5 text-[13px] leading-[1.6] text-ink-muted"
                  >
                    <span aria-hidden="true" className="mt-0.5 text-lavender">
                      →
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CaseSection>

          <CaseSection id="paysplit-deliverables" number="11" title="Project deliverables">
            <Paragraphs
              items={[
                'The case study is documented through the following product documents. Each linked card opens the document in the PaySplit repository.',
              ]}
            />
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PAYSPLIT_DELIVERABLES.map((deliverable, index) => {
                const content = (
                  <>
                    <span className="font-mono text-[9px] uppercase tracking-label text-lavender/80">
                      DOC / {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-4 text-lg leading-[1.2] tracking-[-0.035em] text-ink">
                      {deliverable.title}
                    </h3>
                    <p className="mt-3 text-[12.5px] leading-[1.75] text-ink-muted">
                      {deliverable.description}
                    </p>
                    {deliverable.href ? (
                      <span className="mt-5 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-label text-lavender transition-colors duration-300 group-hover:text-lilac">
                        Open document
                        <FiArrowUpRight aria-hidden="true" className="size-3" />
                      </span>
                    ) : (
                      <span className="mt-5 inline-flex items-center font-mono text-[9px] uppercase tracking-label text-subtle">
                        Not linked
                      </span>
                    )}
                  </>
                )

                return deliverable.href ? (
                  <a
                    key={deliverable.title}
                    href={deliverable.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-float="true"
                    className="group flex flex-col rounded-2xl border border-line bg-surface/70 p-5 transition-colors duration-300 hover:border-lavender/40"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={deliverable.title}
                    className="flex flex-col rounded-2xl border border-line bg-surface/60 p-5"
                  >
                    {content}
                  </div>
                )
              })}
            </div>
            <div className="mt-6">
              <a
                href={PAYSPLIT_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-float="true"
                className={REPO_CLASS}
              >
                <FiGithub aria-hidden="true" className="size-3.5" />
                View project documentation on GitHub
              </a>
            </div>
          </CaseSection>

          <CaseSection id="paysplit-learnings" number="12" title="Key product management learnings">
            <div className="grid gap-4 sm:grid-cols-2">
              {PAYSPLIT_LEARNINGS.map((learning, index) => (
                <article
                  key={learning.title}
                  className="rounded-2xl border border-line bg-surface/70 p-5 sm:p-6"
                >
                  <span className="font-mono text-[9px] uppercase tracking-label text-lavender/80">
                    L / {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 text-xl leading-[1.2] tracking-[-0.04em] text-ink">
                    {learning.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.8] text-ink-muted">
                    {learning.principle}
                  </p>
                </article>
              ))}
            </div>
          </CaseSection>
        </div>

        <p className="mt-12 border-t border-line pt-8 text-sm leading-[1.8] text-ink-muted">
          {PROJECT_PORTFOLIO_NOTE}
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

export default PaySplitCaseStudy
