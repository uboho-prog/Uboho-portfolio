import { useEffect, useRef } from 'react'

interface ParticleFieldProps {
  className?: string
}

interface Particle {
  x: number
  y: number
  radius: number
  vx: number
  vy: number
  alpha: number
  phase: number
  twinkle: number
  color: string
  glow: boolean
}

const PALETTE = [
  '181,106,245',
  '220,203,255',
  '181,106,245',
  '220,203,255',
  '181,106,245',
]

function ParticleField({ className = '' }: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = 0
    let height = 0
    let particles: Particle[] = []
    let frame = 0
    let last = performance.now()

    const build = () => {
      const bounds = canvas.getBoundingClientRect()
      width = Math.max(bounds.width, 1)
      height = Math.max(bounds.height, 1)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(
        40,
        Math.max(12, Math.round((width * height) / 26000)),
      )

      particles = Array.from({ length: count }, () => {
        const color = PALETTE[Math.floor(Math.random() * PALETTE.length)]
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.1 + 0.4,
          vx: (Math.random() - 0.5) * 0.075,
          vy: (Math.random() - 0.5) * 0.06 - 0.015,
          alpha: Math.random() * 0.32 + 0.12,
          phase: Math.random() * Math.PI * 2,
          twinkle: Math.random() * 0.0018 + 0.0006,
          color,
          glow: Math.random() > 0.86,
        }
      })
    }

    const paint = (time: number) => {
      context.clearRect(0, 0, width, height)

      particles.forEach((particle) => {
        const shimmer =
          0.65 + Math.sin(time * particle.twinkle * 1000 + particle.phase) * 0.35
        const alpha = Math.max(0, particle.alpha * shimmer)

        context.beginPath()
        context.arc(
          particle.x,
          particle.y,
          particle.radius,
          0,
          Math.PI * 2,
        )
        context.fillStyle = `rgba(${particle.color},${alpha})`
        if (particle.glow) {
          context.shadowColor = `rgba(${particle.color},${Math.min(alpha + 0.2,0.6)})`
          context.shadowBlur = 8
        } else {
          context.shadowBlur = 0
        }
        context.fill()
      })

      context.shadowBlur = 0
    }

    const animate = (time: number) => {
      const delta = Math.min((time - last) / 16.67, 2.5)
      last = time

      particles.forEach((particle) => {
        particle.x += particle.vx * delta
        particle.y += particle.vy * delta

        if (particle.x < -8) particle.x = width + 8
        if (particle.x > width + 8) particle.x = -8
        if (particle.y < -8) particle.y = height + 8
        if (particle.y > height + 8) particle.y = -8
      })

      paint(time)
      frame = window.requestAnimationFrame(animate)
    }

    build()

    if (reduceMotion) {
      paint(0)
    } else {
      frame = window.requestAnimationFrame(animate)
    }

    const handleVisibility = () => {
      if (reduceMotion) return

      if (document.hidden) {
        window.cancelAnimationFrame(frame)
        frame = 0
      } else if (!frame) {
        last = performance.now()
        frame = window.requestAnimationFrame(animate)
      }
    }

    const handleResize = () => {
      build()
      if (reduceMotion) paint(0)
    }

    document.addEventListener('visibilitychange', handleVisibility)
    window.addEventListener('resize', handleResize)

    return () => {
      window.cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', handleVisibility)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  )
}

export default ParticleField
