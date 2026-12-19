// The site's mark: a command prompt holding the letter L and a blinking
// cursor, like an agent waiting for its next task. Amber, so it stands out
// against the violet site. The cursor blink is pure CSS (.logo-cursor in
// index.css) and stops for people who prefer reduced motion.
const AMBER = "#ffb020";

const LogoMark = ({ size = 40, className = "", animated = true }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    shapeRendering="geometricPrecision"
  >
    {/* Tile */}
    <rect x="2" y="2" width="60" height="60" rx="16" fill="#131318" stroke={AMBER} strokeOpacity="0.35" strokeWidth="1.5" />
    {/* Prompt chevron */}
    <path d="M12 24 L18 30 L12 36" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    {/* L */}
    <path d="M26 18 V44 H40" stroke={AMBER} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
    {/* Cursor */}
    <rect className={animated ? "logo-cursor" : undefined} x="45" y="37.5" width="7.5" height="6.5" rx="1.2" fill={AMBER} />
  </svg>
);

export default LogoMark;
