// The site's hexagon "L" mark, drawn as plain geometry: a crisp hexagon and a
// stroked L, with no blur filters or animation so it stays sharp at any size.
const HexagonCoreLogo = ({ size = 40, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-hidden="true"
    shapeRendering="geometricPrecision"
  >
    {/* Hexagon */}
    <path
      d="M20 2.5 L35.2 11.25 V28.75 L20 37.5 L4.8 28.75 V11.25 Z"
      fill="#130e06"
      stroke="#f5a524"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* L */}
    <path
      d="M16.5 12 V27.5 H26"
      stroke="#fbbf24"
      strokeWidth="3.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default HexagonCoreLogo;
