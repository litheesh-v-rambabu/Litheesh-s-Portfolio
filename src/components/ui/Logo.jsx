// The site's hexagon "L" mark (kept from v1; the four unused logo drafts were removed).
const HexagonCoreLogo = ({ size = 52 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 60 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      {/* Gold → Orange gradient */}
      <linearGradient id="hx-border-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%"   stopColor="#fbbf24" />
        <stop offset="100%" stopColor="#f97316" />
      </linearGradient>
      <linearGradient id="hx-letter-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%"   stopColor="#fde68a" />
        <stop offset="100%" stopColor="#f97316" />
      </linearGradient>
      <radialGradient id="hx-inner-bg" cx="50%" cy="50%" r="50%">
        <stop offset="0%"   stopColor="#1a1005" />
        <stop offset="100%" stopColor="#0a0804" />
      </radialGradient>
      {/* Tight glow — stdDeviation 1 instead of 2 */}
      <filter id="hx-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="hx-spark-glow" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="0.8" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* ── Subtle inner hex ring (extra depth layer) ── */}
    <polygon
      points="41,13 50,30 41,47 19,47 10,30 19,13"
      fill="none"
      stroke="#fbbf24"
      strokeWidth="0.5"
      opacity="0.18"
    />

    {/* ── Main hexagon ── */}
    <polygon
      points="45,9 54,30 45,51 15,51 6,30 15,9"
      fill="url(#hx-inner-bg)"
      stroke="url(#hx-border-grad)"
      strokeWidth="1.8"
    />

    {/* ── Spark dots — gold & orange at alternating corners ── */}
    {/* Top-right */}
    <circle cx="45" cy="9" r="2.5" fill="#fbbf24" filter="url(#hx-spark-glow)">
      <animate attributeName="opacity" values="1;0.25;1" dur="2s"   repeatCount="indefinite" />
      <animate attributeName="r"       values="2.5;1.6;2.5" dur="2s"   repeatCount="indefinite" />
    </circle>

    {/* Bottom-right */}
    <circle cx="45" cy="51" r="2.5" fill="#f97316" filter="url(#hx-spark-glow)">
      <animate attributeName="opacity" values="1;0.25;1" dur="2.4s" begin="0.5s" repeatCount="indefinite" />
      <animate attributeName="r"       values="2.5;1.6;2.5" dur="2.4s" begin="0.5s" repeatCount="indefinite" />
    </circle>

    {/* Left */}
    <circle cx="6" cy="30" r="2.5" fill="#fbbf24" filter="url(#hx-spark-glow)">
      <animate attributeName="opacity" values="1;0.25;1" dur="2.2s" begin="1s"   repeatCount="indefinite" />
      <animate attributeName="r"       values="2.5;1.6;2.5" dur="2.2s" begin="1s"   repeatCount="indefinite" />
    </circle>

    {/* ── "L" centered ── */}
    <text
      x="31" y="41"
      textAnchor="middle"
      fill="url(#hx-letter-grad)"
      fontSize="28"
      fontWeight="800"
      fontFamily="'Segoe UI','Inter',system-ui,sans-serif"
      filter="url(#hx-glow)"
    >L</text>
  </svg>
);


export default HexagonCoreLogo;
