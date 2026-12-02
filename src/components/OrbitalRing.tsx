import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const AMBER = '#FFB347'
const ORCHID = '#B56AF5'
const LILAC = '#DCCBFF'

const TICKS = Array.from({ length: 72 }, (_, index) => {
  const angle = index * 5
  const major = index % 6 === 0
  return { angle, major }
})

const polar = (radius: number, angleDegrees: number) => {
  const radians = (angleDegrees * Math.PI) / 180
  return {
    x: 450 + radius * Math.cos(radians),
    y: 450 + radius * Math.sin(radians),
  }
}

const NODES = [
  { radius: 352, angle: 24, color: AMBER, size: 4 },
  { radius: 300, angle: 128, color: ORCHID, size: 3.2 },
  { radius: 248, angle: 208, color: AMBER, size: 3.6 },
  { radius: 300, angle: 296, color: LILAC, size: 2.6 },
  { radius: 190, angle: 342, color: ORCHID, size: 2.4 },
]

function OrbitalRing() {
  const scope = useRef<HTMLDivElement>(null)
  const outerRef = useRef<SVGGElement>(null)
  const midRef = useRef<SVGGElement>(null)
  const innerRef = useRef<SVGGElement>(null)
  const nodesRef = useRef<SVGGElement>(null)
  const sweepRef = useRef<SVGGElement>(null)
  const glowRef = useRef<SVGCircleElement>(null)
  const pulseRef = useRef<SVGCircleElement>(null)

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      if (reduceMotion) return

      const spin = (
        element: SVGGElement | null,
        duration: number,
        direction: 1 | -1,
      ) => {
        if (!element) return
        gsap.to(element, {
          rotation: 360 * direction,
          svgOrigin: '450 450',
          duration,
          repeat: -1,
          ease: 'none',
        })
      }

      spin(outerRef.current, 120, 1)
      spin(midRef.current, 80, -1)
      spin(innerRef.current, 56, 1)
      spin(nodesRef.current, 36, -1)
      spin(sweepRef.current, 22, 1)

      if (glowRef.current) {
        gsap.fromTo(
          glowRef.current,
          { opacity: 0.78 },
          {
            opacity: 1,
            duration: 3.6,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          },
        )
      }

      if (pulseRef.current) {
        gsap.fromTo(
          pulseRef.current,
          { opacity: 0.12, scale: 0.94 },
          {
            opacity: 0.5,
            scale: 1.03,
            duration: 2.8,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            svgOrigin: '450 450',
            transformOrigin: '50% 50%',
          },
        )
      }
    },
    { scope },
  )

  return (
    <div ref={scope} className="h-full w-full" aria-hidden="true">
      <svg
        className="h-full w-full"
        viewBox="0 0 900 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter
            id="orbital-glow"
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
          >
            <feGaussianBlur stdDeviation="1.5" result="glow-small" />
            <feGaussianBlur stdDeviation="5" result="glow-mid" />
            <feGaussianBlur stdDeviation="13" result="glow-wide" />
            <feMerge>
              <feMergeNode in="glow-wide" />
              <feMergeNode in="glow-mid" />
              <feMergeNode in="glow-small" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <radialGradient id="orbital-disc" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={AMBER} stopOpacity="0.055" />
            <stop offset="55%" stopColor={ORCHID} stopOpacity="0.025" />
            <stop offset="100%" stopColor="#090910" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="orbital-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={AMBER} stopOpacity="0.22" />
            <stop offset="70%" stopColor={ORCHID} stopOpacity="0.06" />
            <stop offset="100%" stopColor="#090910" stopOpacity="0" />
          </radialGradient>

          <linearGradient
            id="orbital-sweep"
            x1="450"
            y1="450"
            x2="760"
            y2="170"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={AMBER} stopOpacity="0" />
            <stop offset="100%" stopColor={AMBER} stopOpacity="0.16" />
          </linearGradient>
        </defs>

        <circle cx="450" cy="450" r="440" fill="url(#orbital-disc)" />
        <circle cx="450" cy="450" r="250" fill="url(#orbital-core)" />

        {/* Slow outer layer: main amber ring, ticks, calibration marks */}
        <g ref={outerRef}>
          <circle
            ref={glowRef}
            cx="450"
            cy="450"
            r="352"
            stroke={AMBER}
            strokeOpacity="0.95"
            strokeWidth="2.6"
            filter="url(#orbital-glow)"
          />
          <circle
            cx="450"
            cy="450"
            r="358"
            stroke={AMBER}
            strokeOpacity="0.1"
            strokeWidth="0.8"
          />
          <circle
            cx="450"
            cy="450"
            r="410"
            stroke={AMBER}
            strokeOpacity="0.14"
            strokeWidth="0.8"
            strokeDasharray="1 9"
          />
          <circle
            cx="450"
            cy="450"
            r="424"
            stroke={ORCHID}
            strokeOpacity="0.09"
            strokeWidth="0.7"
          />

          {TICKS.map(({ angle, major }) => (
            <line
              key={`tick-${angle}`}
              x1="450"
              y1={major ? 98 : 88}
              x2="450"
              y2={major ? 84 : 80}
              stroke={major ? AMBER : LILAC}
              strokeOpacity={major ? 0.55 : 0.22}
              strokeWidth={major ? 1.2 : 0.7}
              transform={`rotate(${angle} 450 450)`}
            />
          ))}

          <path
            d="M450 42 A408 408 0 0 1 858 450"
            stroke={AMBER}
            strokeOpacity="0.22"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          <g fontFamily="'DM Mono', monospace" fontSize="7.5" fill={LILAC}>
            <text
              x="642"
              y="126"
              fillOpacity="0.3"
              letterSpacing="2.4"
              transform="rotate(30 642 126)"
            >
              ORBITAL / 01
            </text>
            <text
              x="656"
              y="798"
              fillOpacity="0.28"
              letterSpacing="2.4"
              transform="rotate(-32 656 798)"
            >
              34.05° N / 118.24° W
            </text>
            <text x="88" y="452" fillOpacity="0.22" letterSpacing="2">
              R 352.0
            </text>
          </g>
        </g>

        {/* Mid layer: dashed arcs and orbit lines */}
        <g ref={midRef}>
          <circle
            cx="450"
            cy="450"
            r="300"
            stroke={ORCHID}
            strokeOpacity="0.2"
            strokeWidth="0.9"
            strokeDasharray="2 8"
          />
          <circle
            cx="450"
            cy="450"
            r="264"
            stroke={ORCHID}
            strokeOpacity="0.13"
            strokeWidth="0.8"
          />
          <path
            d="M450 150 A300 300 0 0 1 750 450"
            stroke={LILAC}
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeLinecap="round"
            strokeDasharray="46 12 4 12"
          />
          <path
            d="M450 750 A300 300 0 0 1 150 450"
            stroke={AMBER}
            strokeOpacity="0.25"
            strokeWidth="1"
            strokeLinecap="round"
            strokeDasharray="20 16"
          />
          <circle
            cx="450"
            cy="450"
            r="248"
            stroke={AMBER}
            strokeOpacity="0.18"
            strokeWidth="0.9"
            strokeDasharray="1 6"
          />
          <rect
            x="443"
            y="143"
            width="14"
            height="14"
            stroke={AMBER}
            strokeOpacity="0.4"
            strokeWidth="0.7"
            transform="rotate(45 450 150)"
          />
        </g>

        {/* Inner layer: fine concentric details */}
        <g ref={innerRef}>
          <circle
            cx="450"
            cy="450"
            r="190"
            stroke={LILAC}
            strokeOpacity="0.14"
            strokeWidth="0.8"
            strokeDasharray="3 7"
          />
          <path
            d="M450 260 A190 190 0 0 0 260 450"
            stroke={ORCHID}
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <path
            d="M450 640 A190 190 0 0 0 640 450"
            stroke={AMBER}
            strokeOpacity="0.2"
            strokeWidth="1"
            strokeDasharray="10 8"
          />
          <circle
            cx="450"
            cy="450"
            r="128"
            stroke={ORCHID}
            strokeOpacity="0.16"
            strokeWidth="0.7"
          />
        </g>

        {/* Orbiting nodes */}
        <g ref={nodesRef}>
          {NODES.map((node) => {
            const point = polar(node.radius, node.angle)
            return (
              <g key={`${node.radius}-${node.angle}`}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={node.size + 7}
                  fill={node.color}
                  fillOpacity="0.08"
                />
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={node.size}
                  fill={node.color}
                  fillOpacity="0.95"
                  filter="url(#orbital-glow)"
                />
              </g>
            )
          })}
        </g>

        {/* Faint radar sweep */}
        <g ref={sweepRef}>
          <path
            d={`M450 450 L ${polar(352, -8).x} ${polar(352, -8).y} A 352 352 0 0 1 ${
              polar(352, 34).x
            } ${polar(352, 34).y} Z`}
            fill="url(#orbital-sweep)"
          />
          <line
            x1="450"
            y1="450"
            x2={polar(352, 34).x}
            y2={polar(352, 34).y}
            stroke={AMBER}
            strokeOpacity="0.28"
            strokeWidth="1"
          />
        </g>

        <circle
          ref={pulseRef}
          cx="450"
          cy="450"
          r="108"
          stroke={ORCHID}
          strokeOpacity="0.16"
          strokeWidth="0.8"
          strokeDasharray="2 10"
        />

        {/* Static crosshair calibration marks */}
        <g stroke={LILAC} strokeOpacity="0.2" strokeWidth="0.7">
          <line x1="450" y1="24" x2="450" y2="44" />
          <line x1="450" y1="856" x2="450" y2="876" />
          <line x1="24" y1="450" x2="44" y2="450" />
          <line x1="856" y1="450" x2="876" y2="450" />
        </g>
      </svg>
    </div>
  )
}

export default OrbitalRing
