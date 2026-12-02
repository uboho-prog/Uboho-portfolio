import { FaGithub } from 'react-icons/fa6'
import { CONTRIBUTIONS } from '../data/contributions'
import PageShell from './PageShell'
import SectionHeading from './SectionHeading'

const REPO_PILL =
  'inline-flex items-center gap-2 rounded-full border border-lavender/45 bg-lavender/10 px-3 py-1.5 font-mono text-[8px] uppercase tracking-label text-lilac transition-[border-color,background-color,box-shadow,color] duration-300 hover:border-lavender hover:bg-lavender/15 hover:shadow-glow-soft'

function linkKind(href: string) {
  if (/\/pull\//.test(href)) return 'pull request'
  if (/\/issues\//.test(href)) return 'issue'
  return 'repo'
}

function OpenSource() {
  return (
    <PageShell>
      <section
        id="page-open-source"
        tabIndex={-1}
        aria-labelledby="open-source-heading"
      >
        <SectionHeading
          eyebrow="05 / GitHub"
          headingId="open-source-heading"
          title={
            <>
              Open Source
              <br />
              <em>Contributions</em>
            </>
          }
          note="Contributions to existing repositories, focused on authentication, API safeguards and safer system behaviour."
        />

        <ol className="m-0 list-none border-t border-line p-0">
          {CONTRIBUTIONS.map((contribution) => (
            <li
              key={contribution.id}
              className="group grid grid-cols-[2rem_1fr] items-start gap-4 border-b border-line px-1 py-7 transition-colors duration-300 hover:bg-surface/40 sm:grid-cols-[4rem_1fr_auto] sm:items-center sm:gap-6 sm:px-4"
            >
              <span
                aria-hidden="true"
                className="pt-1 font-mono text-[9px] tracking-label text-lavender/80 sm:pt-0"
              >
                {contribution.index}
              </span>

              <div className="min-w-0">
                <h3 className="flex items-center gap-3 text-[clamp(21px,2.6vw,30px)] leading-[1.15] tracking-[-0.04em] text-ink transition-colors duration-300 group-hover:text-lilac">
                  <FaGithub
                    aria-hidden="true"
                    className="size-5 shrink-0 text-lavender transition-[color,filter] duration-300 group-hover:drop-shadow-[0_0_10px_rgba(181,106,245,0.6)]"
                  />
                  {contribution.title}
                </h3>
              </div>

              <div className="col-start-2 flex flex-wrap items-center gap-2 sm:col-start-auto sm:justify-self-end">
                <a
                  href={contribution.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-float="true"
                  aria-label={`${linkKind(contribution.repoUrl)}: ${contribution.repoLabel}`}
                  className={REPO_PILL}
                >
                  <FaGithub aria-hidden="true" className="size-3.5 shrink-0 text-lavender" />
                  {linkKind(contribution.repoUrl)}
                </a>
                <a
                  href={contribution.prUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-float="true"
                  aria-label={`${linkKind(contribution.prUrl)} ${contribution.prLabel.replace(
                    'PR ',
                    '',
                  )} on ${contribution.repoLabel}`}
                  className={REPO_PILL}
                >
                  <FaGithub aria-hidden="true" className="size-3.5 shrink-0 text-lavender" />
                  {linkKind(contribution.prUrl)}
                </a>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-9 font-mono text-[9px] uppercase leading-loose tracking-[0.08em] text-subtle">
          More contributions and reviews are added as they land.{' '}
          <a
            href="https://github.com/uboho-prog"
            target="_blank"
            rel="noopener noreferrer"
            data-float="true"
            className="ml-2 inline-flex items-center gap-1 text-ink-muted transition-colors duration-300 hover:text-lavender"
          >
            <FaGithub
              aria-hidden="true"
              className="size-3.5 text-lilac transition-[color,filter] duration-300 hover:text-lavender hover:drop-shadow-[0_0_8px_rgba(181,106,245,0.55)]"
            />
            Explore GitHub <span aria-hidden="true">↗</span>
          </a>
        </p>
      </section>
    </PageShell>
  )
}

export default OpenSource
