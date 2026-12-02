import ParticleField from './ParticleField'

function CircuitTexture() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 mask-fade-left opacity-60"
    >
      <div className="quiet-grid absolute inset-0 opacity-[0.14]" />

      <svg
        className="absolute inset-0 h-full w-full opacity-[0.5]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="#2A2640" strokeWidth="1">
          <path d="M0 178H212V126H388V164H520" />
          <path d="M0 704H168V752H344V714H470" />
          <path d="M1196 148H1040V214H880V186H760" />
          <path d="M1440 626H1252V566H1080V604H980" />
          <path d="M760 0V88H820V132H948" />
          <path d="M212 900V812H280V766H356" />
          <path d="M1440 306H1320V360H1198" />
          <path d="M0 442H96V392H206" />
        </g>

        <g stroke="#B56AF5" strokeOpacity="0.28" strokeWidth="0.8">
          <circle cx="212" cy="178" r="3" />
          <circle cx="520" cy="164" r="3" />
          <circle cx="880" cy="186" r="3" />
          <circle cx="206" cy="392" r="3" />
          <circle cx="948" cy="132" r="3" />
          <rect x="382" y="120" width="12" height="12" />
          <rect x="1252" y="560" width="12" height="12" />
          <rect x="1320" y="300" width="12" height="12" />
        </g>

        <g stroke="#DCCBFF" strokeOpacity="0.18" strokeWidth="0.8">
          <g transform="translate(118 118)">
            <line x1="-9" y1="0" x2="9" y2="0" />
            <line x1="0" y1="-9" x2="0" y2="9" />
            <circle r="3" />
          </g>
          <g transform="translate(1304 742)">
            <line x1="-9" y1="0" x2="9" y2="0" />
            <line x1="0" y1="-9" x2="0" y2="9" />
            <circle r="3" />
          </g>
          <g transform="translate(646 762)">
            <line x1="-7" y1="0" x2="7" y2="0" />
            <line x1="0" y1="-7" x2="0" y2="7" />
          </g>
          <path d="M1266 96h34v34" />
          <path d="M174 806h-34v-34" />
        </g>

        <g
          fill="#DCCBFF"
          fillOpacity="0.34"
          fontFamily="'DM Mono', monospace"
          fontSize="7"
          letterSpacing="1.8"
        >
          <text x="118" y="150">
            SYS / 001
          </text>
          <text x="760" y="74">
            NODE / 06°27&apos;N
          </text>
          <text x="1180" y="640">
            SIGNAL / LOCK
          </text>
          <text x="470" y="740">
            BUILD 2026.01
          </text>
          <text x="1288" y="782">
            LAT 06.45 / LON 03.39
          </text>
        </g>

        <g stroke="#2A2640" strokeWidth="1" strokeOpacity="0.8">
          <path d="M116 132v22M1304 728v22M660 748v22" />
        </g>
      </svg>
    </div>
  )
}

function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#090910_0%,#0E0D18_52%,#0E0D18_100%)]" />

      <div className="absolute -left-[18%] -top-[28%] h-[70vh] w-[70vw] rounded-full bg-[radial-gradient(circle,rgba(181,106,245,0.11),transparent_64%)] blur-3xl" />
      <div className="absolute -bottom-[34%] left-[8%] h-[62vh] w-[62vw] rounded-full bg-[radial-gradient(circle,rgba(181,106,245,0.1),transparent_62%)] blur-3xl" />
      <div className="absolute right-[-12%] top-[8%] h-[78vh] w-[60vw] rounded-full bg-[radial-gradient(circle,rgba(220,203,255,0.12),transparent_60%)] blur-3xl" />

      <CircuitTexture />

      <ParticleField />

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,9,16,0.34),rgba(9,9,16,0.78))] sm:bg-[linear-gradient(90deg,#090910_8%,rgba(9,9,16,0.94)_32%,rgba(9,9,16,0.28)_66%,rgba(9,9,16,0)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-midnight-alt" />
    </div>
  )
}

export default HeroBackground
