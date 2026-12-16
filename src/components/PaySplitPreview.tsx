const BOXES = [
  { x: 44, y: 84, number: '01', lines: ['Income', 'setup'] },
  { x: 276.5, y: 84, number: '02', lines: ['Bank connection', 'and verification'] },
  { x: 509, y: 84, number: '03', lines: ['Salary', 'detection'] },
  { x: 741.5, y: 84, number: '04', lines: ['Salary', 'confirmation'] },
  { x: 741.5, y: 252, number: '05', lines: ['Allocation', 'validation'] },
  { x: 509, y: 252, number: '06', lines: ['User-approved', 'distribution'] },
  { x: 276.5, y: 252, number: '07', lines: ['Reconciliation', 'and tracking'] },
]

const BOX_WIDTH = 214.5
const BOX_HEIGHT = 130

function TopArrow({ x }: { x: number }) {
  return (
    <>
      <line
        x1={x}
        y1="149"
        x2={x + 10}
        y2="149"
        stroke="#B56AF5"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <polygon points={`${x + 14},149 ${x + 8},145 ${x + 8},153`} fill="#B56AF5" fillOpacity="0.7" />
    </>
  )
}

function LeftArrow({ x }: { x: number }) {
  return (
    <>
      <line
        x1={x + 10}
        y1="317"
        x2={x + 4}
        y2="317"
        stroke="#B56AF5"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <polygon points={`${x},317 ${x + 6},313 ${x + 6},321`} fill="#B56AF5" fillOpacity="0.7" />
    </>
  )
}

function PaySplitPreview() {
  return (
    <svg
      viewBox="0 0 1000 438"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="PaySplit proposed allocation workflow: income setup, bank connection and verification, salary detection, salary confirmation, allocation validation, user-approved distribution, reconciliation and tracking. An expected payday is a reminder only and never triggers a distribution."
      className="block h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="paysplit-preview-glow" cx="68%" cy="18%" r="78%">
          <stop offset="0%" stopColor="#B56AF5" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#090910" stopOpacity="0" />
        </radialGradient>
        <pattern
          id="paysplit-preview-dots"
          width="26"
          height="26"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1" cy="1" r="1" fill="#B56AF5" fillOpacity="0.16" />
        </pattern>
      </defs>

      <rect width="1000" height="438" fill="#090910" />
      <rect width="1000" height="438" fill="url(#paysplit-preview-glow)" />
      <rect width="1000" height="438" fill="url(#paysplit-preview-dots)" />

      <text
        x="44"
        y="50"
        fontFamily="'DM Mono', monospace"
        fontSize="13"
        letterSpacing="2.4"
        fill="#B56AF5"
      >
        ALLOCATION WORKFLOW
      </text>
      <text
        x="956"
        y="50"
        textAnchor="end"
        fontFamily="'DM Mono', monospace"
        fontSize="12"
        letterSpacing="2"
        fill="#8C86A3"
      >
        PROPOSED PRODUCT
      </text>

      {BOXES.map((box) => (
        <g key={box.number}>
          <rect
            x={box.x}
            y={box.y}
            width={BOX_WIDTH}
            height={BOX_HEIGHT}
            rx="14"
            fill="#171525"
            fillOpacity="0.92"
            stroke="#2A2640"
          />
          <text
            x={box.x + 18}
            y={box.y + 30}
            fontFamily="'DM Mono', monospace"
            fontSize="12"
            letterSpacing="1.4"
            fill="#B56AF5"
          >
            {box.number}
          </text>
          <circle cx={box.x + BOX_WIDTH - 20} cy={box.y + 26} r="3" fill="#DCCBFF" fillOpacity="0.55" />
          <text
            x={box.x + 18}
            y={box.y + 68}
            fontFamily="'DM Sans', sans-serif"
            fontSize="20"
            fontWeight="600"
            fill="#F4F1FA"
          >
            {box.lines[0]}
          </text>
          <text
            x={box.x + 18}
            y={box.y + 96}
            fontFamily="'DM Sans', sans-serif"
            fontSize="20"
            fontWeight="600"
            fill="#F4F1FA"
          >
            {box.lines[1]}
          </text>
        </g>
      ))}

      <TopArrow x={262} />
      <TopArrow x={494.5} />
      <TopArrow x={727} />

      <line
        x1="848.5"
        y1="216"
        x2="848.5"
        y2="242"
        stroke="#B56AF5"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <polygon points="848.5,248 844.5,241 852.5,241" fill="#B56AF5" fillOpacity="0.7" />

      <LeftArrow x={728} />
      <LeftArrow x={496} />

      <rect
        x="44"
        y="252"
        width={BOX_WIDTH}
        height={BOX_HEIGHT}
        rx="14"
        fill="#B56AF5"
        fillOpacity="0.06"
        stroke="#B56AF5"
        strokeOpacity="0.35"
        strokeDasharray="5 5"
      />
      <text
        x="62"
        y="282"
        fontFamily="'DM Mono', monospace"
        fontSize="11"
        letterSpacing="1.4"
        fill="#B56AF5"
      >
        EXPECTED PAYDAY
      </text>
      <text
        x="62"
        y="314"
        fontFamily="'DM Sans', sans-serif"
        fontSize="16.5"
        fill="#A8A2BF"
      >
        A reminder only.
      </text>
      <text
        x="62"
        y="338"
        fontFamily="'DM Sans', sans-serif"
        fontSize="16.5"
        fill="#A8A2BF"
      >
        Never triggers a
      </text>
      <text
        x="62"
        y="362"
        fontFamily="'DM Sans', sans-serif"
        fontSize="16.5"
        fill="#A8A2BF"
      >
        distribution.
      </text>
    </svg>
  )
}

export default PaySplitPreview
