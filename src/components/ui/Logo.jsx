// The site's mark: a letter L drawn as a small neural network, in amber so it
// stands out against the violet site. A signal pulse runs down the L from the
// input node to the output node, lighting each node as it passes, while the
// faint cross-links shimmer. The motion is pure CSS (see .logo-* in
// index.css) and stops for people who prefer reduced motion.
const nodes = [
  { x: 14, y: 9, end: true, delay: 0 },
  { x: 14, y: 17, delay: 0.49 },
  { x: 14, y: 25, delay: 0.98 },
  { x: 14, y: 32, hub: true, delay: 1.42 },
  { x: 22, y: 32, delay: 1.91 },
  { x: 30, y: 32, end: true, delay: 2.4 },
];

const AMBER = "#ffb020";

const LogoMark = ({ size = 40, className = "", animated = true }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${animated ? "logo-animated" : ""} ${className}`}
    aria-hidden="true"
    shapeRendering="geometricPrecision"
  >
    {/* Tile */}
    <rect x="1" y="1" width="38" height="38" rx="10" fill="#131318" stroke={AMBER} strokeOpacity="0.4" strokeWidth="1" />

    {/* Cross-links, like weights between layers */}
    <g className="logo-links" stroke={AMBER} strokeOpacity="0.45" strokeWidth="1.1" strokeLinecap="round" strokeDasharray="2 2.5">
      <path d="M14 9 L22 32" />
      <path d="M14 17 L22 32" />
      <path d="M14 25 L30 32" />
    </g>

    {/* The L */}
    <path d="M14 9 V32 H30" stroke={AMBER} strokeOpacity="0.75" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

    {/* Signal pulse travelling along the L */}
    <path
      className="logo-pulse"
      d="M14 9 V32 H30"
      pathLength="100"
      stroke="#fff3d6"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="14 200"
      strokeDashoffset="14"
      opacity="0"
    />

    {/* Nodes, each with a glow ring that flashes as the pulse arrives */}
    {nodes.map((n) => (
      <g key={`${n.x}-${n.y}`}>
        <circle
          className="logo-ring"
          cx={n.x}
          cy={n.y}
          r={n.hub ? 6 : 5}
          fill={AMBER}
          opacity="0"
          style={{ animationDelay: `${n.delay}s` }}
        />
        <circle
          cx={n.x}
          cy={n.y}
          r={n.hub ? 3.6 : 2.8}
          fill={n.end ? "#ffffff" : AMBER}
          stroke="#131318"
          strokeWidth="0.9"
        />
      </g>
    ))}
  </svg>
);

export default LogoMark;
