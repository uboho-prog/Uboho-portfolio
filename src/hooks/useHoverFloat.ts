import { useEffect } from 'react'
import gsap from 'gsap'

const FLOAT_SELECTOR = '[data-float]'
const GLOW = 'drop-shadow(0 5px 14px rgba(181,106,245,0.22))'
const NO_GLOW = 'drop-shadow(0 0 0 rgba(181,106,245,0))'

/**
 * One delegated hover treatment for buttons and links marked with
 * `data-float`. Only runs on devices that can hover and when the visitor has
 * not asked for reduced motion.
 */
export function useHoverFloat() {
  useEffect(() => {
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (!hoverQuery.matches || motionQuery.matches) return

    let active: HTMLElement | null = null

    const reset = (element: HTMLElement) => {
      gsap.to(element, {
        y: 0,
        scale: 1,
        filter: NO_GLOW,
        duration: 0.25,
        ease: 'power2.out',
        overwrite: 'auto',
        onComplete: () => {
          gsap.set(element, { clearProps: 'transform,filter' })
        },
      })
    }

    const leave = () => {
      if (!active) return
      const element = active
      active = null
      reset(element)
    }

    const handleOver = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>(
        FLOAT_SELECTOR,
      )

      if (!target || target === active) return
      if (target.closest('[data-float-disabled]')) return

      if (active) reset(active)

      active = target
      gsap.to(target, {
        y: -2.5,
        scale: 1.02,
        filter: GLOW,
        duration: 0.25,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }

    const handleOut = (event: MouseEvent) => {
      if (!active) return

      const related = event.relatedTarget as Node | null
      if (related && active.contains(related)) return

      leave()
    }

    document.addEventListener('mouseover', handleOver)
    document.addEventListener('mouseout', handleOut)

    return () => {
      document.removeEventListener('mouseover', handleOver)
      document.removeEventListener('mouseout', handleOut)

      if (active) {
        gsap.killTweensOf(active)
        gsap.set(active, { clearProps: 'transform,filter' })
        active = null
      }
    }
  }, [])
}

export default useHoverFloat
