// The site's mark: a letter L drawn as a small neural network. Six nodes form
// the L, faint links cross between them like network weights, and the two
// white end nodes read as input and output. Plain SVG, so it stays sharp at
// any size.
const nodes = [
  { x: 14, y: 9, end: true },
  { x: 14, y: 17 },
  { x: 14, y: 25 },
  { x: 14, y: 32, hub: true },
  { x: 22, y: 32 },
  { x: 30, y: 32, end: true },
];

const LogoMark = ({ size = 40, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    shapeRendering="geometricPrecision"
  >
    {/* Tile */}
    <rect x="1" y="1" width="38" height="38" rx="10" fill="#131318" stroke="#3c3860" strokeWidth="1" />

    {/* Faint cross-links, like weights between layers */}
    <g stroke="#8b7cff" strokeOpacity="0.38" strokeWidth="1.2" strokeLinecap="round">
      <path d="M14 9 L22 32" />
      <path d="M14 17 L22 32" />
      <path d="M14 25 L30 32" />
    </g>

    {/* The L */}
    <path d="M14 9 V32 H30" stroke="#b3a9ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

    {/* Nodes */}
    {nodes.map((n) => (
      <circle
        key={`${n.x}-${n.y}`}
        cx={n.x}
        cy={n.y}
        r={n.hub ? 3.6 : 2.8}
        fill={n.end ? "#ffffff" : "#8b7cff"}
        stroke="#131318"
        strokeWidth="0.9"
      />
    ))}
  </svg>
);

export default LogoMark;
