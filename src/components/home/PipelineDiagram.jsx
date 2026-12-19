// A small architecture diagram drawn from a list of steps, used in place of a
// screenshot on project cards. Pure HTML/CSS, so it is sharp at any size.
const PipelineDiagram = ({ steps = [] }) => (
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0b0920] px-5 py-6">
    <div
      aria-hidden
      className="absolute inset-0 opacity-[0.35]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    />
    <ol className="relative flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2.5" aria-label="Architecture">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-1.5">
          <span
            className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] leading-none sm:text-[12px] ${
              i === steps.length - 1
                ? "border-violet/60 bg-violet/20 text-white"
                : "border-white/15 bg-white/[0.04] text-white/85"
            }`}
          >
            {s}
          </span>
          {i < steps.length - 1 && (
            <svg width="14" height="10" viewBox="0 0 14 10" aria-hidden className="shrink-0 text-violet/70">
              <path d="M0 5h12M8 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  </div>
);

export default PipelineDiagram;
