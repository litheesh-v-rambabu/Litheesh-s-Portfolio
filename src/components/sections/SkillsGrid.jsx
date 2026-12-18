import Reveal from "../ui/Reveal";
import { skillGroups } from "../../constants";

const tints = ["text-teal", "text-violet", "text-sky-300", "text-fuchsia-300"];

// Skills grouped by area, as readable chips (replaces the old 3D icon balls).
const SkillsGrid = () => (
  <div className="grid gap-5 sm:grid-cols-2">
    {skillGroups.map((g, i) => (
      <Reveal key={g.title} delay={i * 0.06} className="card p-5 sm:p-6">
        <h3 className={`font-mono text-[12px] uppercase tracking-[0.18em] ${tints[i % tints.length]}`}>{g.title}</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {g.items.map((s) => (
            <li key={s} className="chip text-[13px] text-white/85 transition-colors hover:border-white/25 hover:text-white">
              {s}
            </li>
          ))}
        </ul>
      </Reveal>
    ))}
  </div>
);

export default SkillsGrid;
