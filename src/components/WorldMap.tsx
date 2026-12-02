import { WORLD_MAP_DOTS } from './worldMapDots'

const LAGOS_X = 183.4
const LAGOS_Y = 83.5

function WorldMap() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative mt-4 w-full select-none overflow-hidden rounded-2xl border border-line/80 bg-surface/60 p-2 shadow-[inset_0_0_38px_rgba(9,9,16,0.7)]"
    >
      <div className="[mask-image:radial-gradient(ellipse_at_center,black_34%,transparent_100%)]">
        <svg
          viewBox="0 0 360 180"
          className="block h-auto w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="lagos-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFC46B" stopOpacity="1" />
              <stop offset="42%" stopColor="#FFB347" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FFB347" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g fill="#DCCBFF" fillOpacity="0.5" opacity="0.42">
            {WORLD_MAP_DOTS.map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="1.15" />
            ))}
          </g>

          <g data-map-marker>
            <circle cx={LAGOS_X} cy={LAGOS_Y} r="9.5" fill="url(#lagos-glow)" />
            <circle
              cx={LAGOS_X}
              cy={LAGOS_Y}
              r="3.6"
              stroke="#FFB347"
              strokeOpacity="0.8"
              strokeWidth="0.6"
            />
            <circle cx={LAGOS_X} cy={LAGOS_Y} r="1.7" fill="#FFC46B" />
          </g>
        </svg>
      </div>
    </div>
  )
}

export default WorldMap
