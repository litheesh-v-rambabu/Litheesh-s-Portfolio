import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { experiences } from "../../constants";
import Reveal from "../ui/Reveal";

// Vertical timeline. `compact` shows the first two points per role with a
// "show more" toggle, which keeps the home page short.
const Role = ({ exp, index, compact }) => {
  const [expanded, setExpanded] = useState(!compact);
  const points = expanded ? exp.points : exp.points.slice(0, 2);
  const isCurrent = /present/i.test(exp.date);

  return (
    <Reveal delay={index * 0.05} as="li" className="relative pl-12 sm:pl-16">
      {/* Node on the line */}
      <span
        className="absolute left-0 top-1 grid h-9 w-9 place-items-center overflow-hidden rounded-xl border border-white/10 sm:h-11 sm:w-11"
        style={{ background: exp.iconBg || "#131318" }}
      >
        {exp.icon ? (
          <img src={exp.icon} alt="" className="h-[70%] w-[70%] object-contain" loading="lazy" />
        ) : (
          <span className="font-display text-[13px] font-semibold text-teal">{exp.initials}</span>
        )}
      </span>

      <div className="card card-hover p-5 sm:p-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div>
            <h3 className="font-display text-[18px] font-semibold text-white sm:text-[20px]">{exp.title}</h3>
            <p className="text-[14px] font-medium text-teal">
              {exp.company_name}
              {exp.location && <span className="font-normal text-muted"> · {exp.location}</span>}
            </p>
          </div>
          <p className="flex shrink-0 items-center gap-2 font-mono text-[12px] text-muted sm:pt-1">
            {isCurrent && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />}
            {exp.date}
          </p>
        </div>

        <ul className="mt-4 space-y-2.5">
          <AnimatePresence initial={false}>
            {points.map((p) => (
              <motion.li
                key={p}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex gap-3 text-[14px] leading-relaxed text-secondary"
              >
                <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-teal/70" />
                <span>{p}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {compact && exp.points.length > 2 && (
          <button
            onClick={() => setExpanded((v) => !v)}
            className="mt-3 text-[13px] font-medium text-secondary underline-offset-4 hover:text-white hover:underline"
            aria-expanded={expanded}
          >
            {expanded ? "Show less" : `Show ${exp.points.length - 2} more`}
          </button>
        )}
      </div>
    </Reveal>
  );
};

const ExperienceTimeline = ({ compact = false, limit }) => {
  const list = limit ? experiences.slice(0, limit) : experiences;
  return (
    <ol className="relative space-y-6">
      <span aria-hidden className="absolute bottom-4 left-[17px] top-4 w-px bg-gradient-to-b from-teal/60 via-violet/40 to-transparent sm:left-[21px]" />
      {list.map((exp, i) => (
        <Role key={`${exp.company_name}-${exp.title}`} exp={exp} index={i} compact={compact} />
      ))}
    </ol>
  );
};

export default ExperienceTimeline;
