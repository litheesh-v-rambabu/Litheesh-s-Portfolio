const AMBER = "#ffb020";

/*
 * Neuron logo (option B, picked by Litheesh): the L is one neuron.
 * Dendrites branch from the cell body at the top, a signal travels
 * down and along the L, and two outputs fan out at the end.
 */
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
    <rect x="2" y="2" width="60" height="60" rx="16" fill="#131318" stroke={AMBER} strokeOpacity="0.35" strokeWidth="1.5" />
    <g stroke={AMBER} strokeWidth="2.6" strokeLinecap="round" strokeOpacity="0.8">
      <path d="M22 16 L14.5 9.5" />
      <path d="M22 16 L22 7.5" />
      <path d="M22 16 L29.5 9.5" />
      <path d="M46 46 L52 40" />
      <path d="M46 46 L52 52" />
    </g>
    <path d="M22 16 V46 H46" stroke={AMBER} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
    {animated && (
      <path
        className="logo-spark"
        d="M22 16 V46 H46"
        pathLength="100"
        stroke="#fff7e0"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="12 200"
        strokeDashoffset="12"
      />
    )}
    <circle cx="22" cy="16" r="5" fill={AMBER} />
    <circle cx="52" cy="40" r="2.6" fill="#ffffff" />
    <circle cx="52" cy="52" r="2.6" fill="#ffffff" />
  </svg>
);

export default LogoMark;
