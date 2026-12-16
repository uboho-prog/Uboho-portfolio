import { useEffect, useRef, useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { FiCheck, FiCopy } from 'react-icons/fi'
import { PROFILE } from '../data/profile'
import PageShell from './PageShell'

function Contact() {
  const [copied, setCopied] = useState(false)
  const copyTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current)
    }
  }, [])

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
        id="page-contact"
        tabIndex={-1}
        aria-labelledby="contact-heading"
        className="pt-2"
      >
        <p className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" />
          07 / Make contact
        </p>

        <h2
          id="contact-heading"
          className="mt-6 max-w-[1000px] text-balance text-[clamp(46px,8.6vw,104px)] leading-[0.94] tracking-[-0.06em] text-ink"
        >
          Let&apos;s build reliable
          <br />
          <em>software together.</em>
        </h2>

        <div className="mt-14 grid gap-10 border-t border-line pt-9 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="max-w-[440px] text-[15px] leading-[1.85] text-ink-muted">
              I&apos;m interested in thoughtful teams, meaningful engineering
              challenges and conversations at the intersection of AI-native
              software engineering, cybersecurity and product management.
            </p>

            <div className="mt-8">
              <p className="font-mono text-[9px] uppercase tracking-label text-subtle">
                Email
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  data-float="true"
                  className="break-all text-[15px] text-ink transition-colors duration-300 hover:text-lavender"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  data-float="true"
                  aria-label={
                    copied
                      ? 'Email address copied'
                      : `Copy email address ${PROFILE.email}`
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[8px] uppercase tracking-label text-subtle transition-[color,border-color,background-color] duration-300 hover:border-lavender/45 hover:bg-lavender/10 hover:text-lilac"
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
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
            <a
              href="https://github.com/uboho-prog"
              target="_blank"
              rel="noopener noreferrer"
              data-float="true"
              className="group inline-flex items-center gap-8 rounded-full border border-transparent bg-fuchsia px-6 py-3.5 font-mono text-[10px] uppercase tracking-label text-midnight transition-[filter,box-shadow] duration-300 hover:brightness-110 hover:shadow-glow-fuchsia"
            >
              <span className="inline-flex items-center gap-2">
                <FaGithub aria-hidden="true" className="size-3.5 shrink-0" />
                GitHub
              </span>
              <span
                aria-hidden="true"
                className="text-sm transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </a>

            <a
              href="https://www.linkedin.com/in/uboho-akpanitiat-88a6b9231/"
              target="_blank"
              rel="noopener noreferrer"
              data-float="true"
              className="group inline-flex items-center gap-2 text-[12px] font-medium text-ink-muted transition-colors duration-300 hover:text-lavender"
            >
              Connect on LinkedIn
              <span
                aria-hidden="true"
                className="text-lavender transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </a>
          </div>
        </div>

        <div className="mt-20 border-t border-line" />

        <footer className="flex flex-wrap items-center justify-between gap-5 py-7 font-mono text-[8px] uppercase tracking-label text-subtle">
          <span>© 2026 Uboho</span>
          <span className="hidden sm:inline">
            Built with curiosity &amp; intention
          </span>
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/uboho-prog"
              target="_blank"
              rel="noopener noreferrer"
              data-float="true"
              className="py-1 transition-colors duration-300 hover:text-lavender"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/uboho-akpanitiat-88a6b9231/"
              target="_blank"
              rel="noopener noreferrer"
              data-float="true"
              className="py-1 transition-colors duration-300 hover:text-lavender"
            >
              LinkedIn ↗
            </a>
          </div>
        </footer>
      </section>
    </PageShell>
  )
}

export default Contact
