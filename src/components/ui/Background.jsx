// Fixed, lightweight backdrop: soft aurora glows, a fading grid and film grain.
// Pure CSS, so it costs far less than the old full-page Three.js star field.
const Background = () => (
  <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-primary">
    <div className="absolute -top-[20%] -left-[10%] h-[60vh] w-[60vw] rounded-full bg-teal/20 blur-[120px] animate-aurora-1" />
    <div className="absolute -top-[10%] right-[-15%] h-[55vh] w-[55vw] rounded-full bg-violet/20 blur-[130px] animate-aurora-2" />
    <div className="absolute bottom-[-25%] left-[20%] h-[50vh] w-[50vw] rounded-full bg-sky-500/10 blur-[140px] animate-aurora-1" />
    <div className="absolute inset-0 grid-bg" />
    <div className="absolute inset-0 noise" />
  </div>
);

export default Background;
