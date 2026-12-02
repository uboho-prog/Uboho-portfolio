import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import type { ReactNode } from 'react'

interface PageTransitionProps {
  children: ReactNode
}

function PageTransition({ children }: PageTransitionProps) {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const element = scope.current
      if (!element) return

      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      if (reduceMotion) {
        gsap.set(element, { clearProps: 'all' })
        return
      }

      const tween = gsap.fromTo(
        element,
        { y: 16, filter: 'blur(4px)' },
        {
          y: 0,
          filter: 'blur(0px)',
          duration: 0.5,
          ease: 'power2.out',
        },
      )

      return () => {
        tween.kill()
      }
    },
    { scope },
  )

  return <div ref={scope}>{children}</div>
}

export default PageTransition
