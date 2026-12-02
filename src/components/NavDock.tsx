import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { NAV_ITEMS } from '../data/navigation'
import NavButton from './NavButton'
import NavModal from './NavModal'

interface NavDockProps {
  currentPage: string
  onNavigate: (id: string) => void
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function NavDock({ currentPage, onNavigate }: NavDockProps) {
  const [open, setOpen] = useState(false)

  const currentItem =
    NAV_ITEMS.find((item) => item.id === currentPage) ?? NAV_ITEMS[0]
  const [displayedLabel, setDisplayedLabel] = useState(currentItem.label)

  const buttonRef = useRef<HTMLButtonElement>(null)
  const floatRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const iconRef = useRef<HTMLSpanElement>(null)
  const lineOneRef = useRef<HTMLSpanElement>(null)
  const lineTwoRef = useRef<HTMLSpanElement>(null)

  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const openRef = useRef(open)

  useEffect(() => {
    openRef.current = open
  }, [open])

  /* Clear any hover offset before the open/close timeline measures the button. */
  useEffect(() => {
    if (!open || !floatRef.current) return

    gsap.killTweensOf(floatRef.current)
    gsap.set(floatRef.current, { clearProps: 'transform,filter' })
  }, [open])

  const closeMenu = useCallback(() => {
    setOpen(false)
    window.requestAnimationFrame(() => {
      buttonRef.current?.focus({ preventScroll: true })
    })
  }, [])

  /* Swap the button label when the active page changes. */
  useEffect(() => {
    const label = labelRef.current
    if (!label) return

    if (openRef.current || prefersReducedMotion()) {
      setDisplayedLabel(currentItem.label)
      return
    }

    const tl = gsap.timeline()
    tl.to(label, { opacity: 0, y: -6, duration: 0.14, ease: 'power2.in' })
      .call(() => setDisplayedLabel(currentItem.label))
      .fromTo(
        label,
        { opacity: 1, y: 6 },
        { opacity: 1, y: 0, duration: 0.26, ease: 'power2.out' },
      )

    return () => {
      tl.kill()
    }
  }, [currentItem.label])

  /* One reusable timeline, played forwards to open and reversed to close. */
  useEffect(() => {
    const panel = panelRef.current
    const button = buttonRef.current
    const overlay = overlayRef.current
    const label = labelRef.current
    const icon = iconRef.current
    const lineOne = lineOneRef.current
    const lineTwo = lineTwoRef.current

    if (!panel || !button || !overlay || !label || !icon || !lineOne || !lineTwo) {
      return
    }

    const links = panel.querySelectorAll<HTMLElement>('[data-nav-link]')
    const chrome = panel.querySelectorAll<HTMLElement>('[data-nav-chrome]')

    if (prefersReducedMotion()) {
      if (open) {
        panel.style.display = 'block'
        overlay.style.display = 'block'
        gsap.set(panel, { clearProps: 'width,height,borderRadius', opacity: 1 })
        gsap.set(overlay, { opacity: 1 })
        gsap.set([...links, ...chrome], { opacity: 1, y: 0 })
        gsap.set(button, {
          width: 54,
          height: 54,
          borderRadius: 999,
          clearProps: 'transform',
        })
        gsap.set(label, { opacity: 0 })
        gsap.set(icon, { x: 2 })
        gsap.set(lineOne, { rotation: 45, y: 3 })
        gsap.set(lineTwo, { rotation: -45, y: -3 })
      } else {
        panel.style.display = 'none'
        overlay.style.display = 'none'
        gsap.set(panel, { clearProps: 'width,height,borderRadius,opacity' })
        gsap.set(button, { clearProps: 'width,height,borderRadius,transform' })
        gsap.set(label, { clearProps: 'opacity,transform' })
        gsap.set(icon, { clearProps: 'transform' })
        gsap.set([lineOne, lineTwo], { clearProps: 'transform' })
      }
      return
    }

    const buildTimeline = () => {
      panel.style.width = ''
      panel.style.height = ''
      gsap.set(panel, { opacity: 0 })

      const targetWidth = panel.offsetWidth
      const targetHeight = panel.offsetHeight
      const closedWidth = button.offsetWidth
      const closedHeight = button.offsetHeight
      const closedSize = Math.max(closedHeight, 52)
      const iconShift = closedSize / 2 - (closedSize - 20 - 9)

      gsap.set(panel, {
        width: closedWidth,
        height: closedHeight,
        borderRadius: 999,
      })
      gsap.set(overlay, { opacity: 0 })
      gsap.set([...links, ...chrome], { opacity: 0 })
      gsap.set(button, { width: closedWidth, height: closedHeight })
      gsap.set(label, { opacity: 1, x: 0 })
      gsap.set(icon, { x: 0 })
      gsap.set([lineOne, lineTwo], { rotation: 0, y: 0 })

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: 'power3.inOut' },
        onReverseComplete: () => {
          panel.style.display = 'none'
          overlay.style.display = 'none'
          gsap.set(panel, {
            clearProps: 'width,height,borderRadius,opacity',
          })
          gsap.set(button, { clearProps: 'width,height,borderRadius' })
          gsap.set(label, { clearProps: 'opacity,transform' })
          gsap.set(icon, { clearProps: 'transform' })
          gsap.set([lineOne, lineTwo], { clearProps: 'transform' })
        },
      })

      tl.to(overlay, { opacity: 1, duration: 0.4, ease: 'power2.out' }, 0)
        .to(
          panel,
          {
            width: targetWidth,
            height: targetHeight,
            borderRadius: 20,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.inOut',
          },
          0,
        )
        .to(
          button,
          {
            width: closedSize,
            height: closedSize,
            borderRadius: 999,
            duration: 0.55,
          },
          0,
        )
        .to(label, { opacity: 0, duration: 0.18, ease: 'power2.in' }, 0)
        .to(icon, { x: iconShift, duration: 0.55 }, 0)
        .to(lineOne, { rotation: 45, y: 3, duration: 0.5 }, 0)
        .to(lineTwo, { rotation: -45, y: -3, duration: 0.5 }, 0)
        .fromTo(
          chrome,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            stagger: 0.04,
            ease: 'power2.out',
          },
          0.25,
        )
        .fromTo(
          links,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.06,
            ease: 'power3.out',
          },
          0.4,
        )

      return tl
    }

    if (open) {
      panel.style.display = 'block'
      overlay.style.display = 'block'

      let tl = timelineRef.current

      if (!tl || tl.progress() === 0) {
        tl?.kill()
        tl = buildTimeline()
        timelineRef.current = tl
      }

      tl.play()
      return
    }

    timelineRef.current?.reverse()
  }, [open])

  /* Focus trapping, escape handling and scroll lock while open. */
  useEffect(() => {
    if (!open) return

    const panel = panelRef.current
    const button = buttonRef.current
    if (!panel || !button) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const getFocusable = () =>
      Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      )

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeMenu()
        return
      }

      if (event.key !== 'Tab') return

      const focusable = [...getFocusable(), button]
      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (
        !panel.contains(document.activeElement) &&
        document.activeElement !== button
      ) {
        event.preventDefault()
        first.focus()
        return
      }

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    const focusTimer = window.setTimeout(() => {
      const activeLink = panel.querySelector<HTMLElement>(
        '[aria-current="page"]',
      )
      const target = activeLink ?? getFocusable()[0]
      target?.focus({ preventScroll: true })
    }, 520)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
    }
  }, [closeMenu, open])

  useEffect(() => {
    return () => {
      timelineRef.current?.kill()
      document.body.style.overflow = ''
    }
  }, [])

  const handleSelect = (id: string) => {
    setOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <NavModal
        open={open}
        items={NAV_ITEMS}
        activePage={currentPage}
        onSelect={handleSelect}
        onClose={closeMenu}
        panelRef={panelRef}
        overlayRef={overlayRef}
      />
      <NavButton
        open={open}
        label={displayedLabel}
        activeLabel={currentItem.label}
        onClick={() => setOpen((previous) => !previous)}
        buttonRef={buttonRef}
        floatRef={floatRef}
        labelRef={labelRef}
        iconRef={iconRef}
        lineOneRef={lineOneRef}
        lineTwoRef={lineTwoRef}
      />
    </>
  )
}

export default NavDock
