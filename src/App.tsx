import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { NAV_ITEMS } from './data/navigation'
import { PROJECTS } from './data/projects'
import About from './components/About'
import Contact from './components/Contact'
import Hero from './components/Hero'
import NavDock from './components/NavDock'
import OpenSource from './components/OpenSource'
import PageTransition from './components/PageTransition'
import PaySplitCaseStudy from './components/PaySplitCaseStudy'
import ProjectDetail from './components/ProjectDetail'
import Projects from './components/Projects'
import Services from './components/Services'
import Skills from './components/Skills'
import Topbar from './components/Topbar'
import { useHoverFloat } from './hooks/useHoverFloat'

const VALID_PAGES = new Set(NAV_ITEMS.map((item) => item.id))

const DEFAULT_META_DESCRIPTION =
  'Uboho Akpanitiat works across AI-native software engineering, cybersecurity and product management. Building intelligent systems and securing what matters.'

const PAGE_TITLES: Record<string, string> = {
  home: 'Uboho Akpanitiat | AI-Native Software Engineering, Cybersecurity and Product Management',
  about: 'About | Uboho Akpanitiat',
  projects: 'Projects | Uboho Akpanitiat',
  'open-source': 'Open Source | Uboho Akpanitiat',
  skills: 'Skills | Uboho Akpanitiat',
  services: 'My Services | Uboho Akpanitiat',
  contact: 'Contact | Uboho Akpanitiat',
}

interface Route {
  page: string
  projectId?: string
}

function normalizeTarget(value: string) {
  return value.replace(/^#\/?/, '')
}

function parseRoute(value: string): Route {
  const raw = normalizeTarget(value)

  if (raw.startsWith('projects/')) {
    const projectId = raw.slice('projects/'.length)

    if (PROJECTS.some((project) => project.id === projectId)) {
      return { page: 'projects', projectId }
    }
  }

  return { page: VALID_PAGES.has(raw) ? raw : 'home' }
}

function readRoute() {
  return parseRoute(window.location.hash)
}

function routeKey(route: Route) {
  return `${route.page}:${route.projectId ?? ''}`
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function App() {
  const [route, setRoute] = useState<Route>(readRoute)
  useHoverFloat()

  const routeRef = useRef(route)
  const mainRef = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    const project = route.projectId
      ? PROJECTS.find((entry) => entry.id === route.projectId)
      : null

    document.title = project
      ? (project.metaTitle ?? `${project.title} | Projects | Uboho Akpanitiat`)
      : (PAGE_TITLES[route.page] ?? PAGE_TITLES.home)

    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        project?.metaDescription ?? DEFAULT_META_DESCRIPTION,
      )
  }, [route])

  /* Deep links must not let the browser jump to the page anchor on load. */
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    })
    const timer = window.setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }, 60)

    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [])

  /* Keep the view in sync with browser history / deep links. */
  useEffect(() => {
    const handleHistory = () => {
      const next = readRoute()
      if (routeKey(next) === routeKey(routeRef.current)) return

      routeRef.current = next
      setRoute(next)
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      window.requestAnimationFrame(() => {
        mainRef.current?.focus({ preventScroll: true })
      })
    }

    window.addEventListener('popstate', handleHistory)
    window.addEventListener('hashchange', handleHistory)

    return () => {
      window.removeEventListener('popstate', handleHistory)
      window.removeEventListener('hashchange', handleHistory)
    }
  }, [])

  const navigate = useCallback((target: string) => {
    const next = parseRoute(target)
    if (routeKey(next) === routeKey(routeRef.current)) return

    const element = mainRef.current
    const hash = next.projectId ? `projects/${next.projectId}` : next.page

    const commit = () => {
      routeRef.current = next
      setRoute(next)
      window.history.pushState(null, '', `#${hash}`)
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      window.requestAnimationFrame(() => {
        mainRef.current?.focus({ preventScroll: true })
      })
    }

    if (!element || prefersReducedMotion()) {
      commit()
      return
    }

    timelineRef.current?.kill()

    const timeline = gsap.timeline({
      onComplete: () => {
        timelineRef.current = null
      },
    })

    timeline
      .to(element, {
        opacity: 0,
        y: -14,
        filter: 'blur(4px)',
        duration: 0.26,
        ease: 'power2.in',
      })
      .call(commit)
      .set(element, { y: 0, filter: 'none' })
      .fromTo(
        element,
        { opacity: 0 },
        { opacity: 1, duration: 0.36, ease: 'power2.out' },
      )

    timelineRef.current = timeline
  }, [])

  useEffect(() => {
    return () => {
      timelineRef.current?.kill()
    }
  }, [])

  const renderPage = () => {
    if (route.page === 'projects' && route.projectId) {
      const index = PROJECTS.findIndex(
        (project) => project.id === route.projectId,
      )
      const project = PROJECTS[index]

      if (project) {
        const previous = index > 0 ? PROJECTS[index - 1] : undefined
        const next = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : undefined

        if (project.id === 'paysplit') {
          return (
            <PaySplitCaseStudy
              project={project}
              previous={previous}
              next={next}
              onNavigate={navigate}
            />
          )
        }

        return (
          <ProjectDetail
            project={project}
            previous={previous}
            next={next}
            onNavigate={navigate}
          />
        )
      }
    }

    switch (route.page) {
      case 'about':
        return <About />
      case 'projects':
        return <Projects onNavigate={navigate} />
      case 'open-source':
        return <OpenSource />
      case 'skills':
        return <Skills />
      case 'services':
        return <Services onNavigate={navigate} />
      case 'contact':
        return <Contact />
      default:
        return <Hero onNavigate={navigate} />
    }
  }

  return (
    <>
      <div className="noise" aria-hidden="true" />

      <a
        className="skip-link focus:translate-y-0"
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          mainRef.current?.focus({ preventScroll: true })
        }}
      >
        Skip to content
      </a>

      <Topbar onNavigate={navigate} />

      <div
        ref={mainRef}
        id="main"
        tabIndex={-1}
        className="relative z-10 outline-none"
      >
        <PageTransition key={routeKey(route)}>{renderPage()}</PageTransition>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[45] h-32 bg-gradient-to-t from-midnight via-midnight/75 to-transparent"
      />

      <NavDock currentPage={route.page} onNavigate={navigate} />
    </>
  )
}

export default App
