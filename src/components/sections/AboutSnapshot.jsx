import Reveal from "../ui/Reveal";
import { bio, focusAreas, profile } from "../../constants";
import { IconSpark, IconCode, IconCap, IconBriefcase } from "../ui/Icons";

const focusIcon = { spark: IconSpark, code: IconCode, cpu: IconBriefcase };

// Bio + "what I do" + education. `full` adds the education block.
const AboutSnapshot = ({ full = false }) => (
  <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
    <Reveal>
      <div className="space-y-5 text-[16px] leading-[1.8] text-secondary sm:text-[17px]">
        {bio.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>

      {(full || profile.education.length > 0) && (
        <div className="mt-8">
          <h3 className="font-mono text-[11.5px] uppercase tracking-[0.18em] text-muted">Education</h3>
          <ul className="mt-4 space-y-3">
            {profile.education.map((e) => (
              <li key={e.school} className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-violet/10 text-violet">
                  <IconCap width={16} height={16} />
                </span>
                <span>
                  <span className="block text-[15px] font-medium text-white">{e.degree}</span>
                  <span className="text-[13.5px] text-secondary">
                    {e.school}
                    {e.date && <span className="text-muted"> · {e.date}</span>}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Reveal>

    <div className="grid gap-4">
      {focusAreas.map((f, i) => {
        const Icon = focusIcon[f.icon] || IconSpark;
        return (
          <Reveal key={f.title} delay={0.08 * i} className="card card-hover flex gap-4 p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-teal/20 to-violet/20 text-teal ring-1 ring-white/10">
              <Icon width={20} height={20} />
            </span>
            <div>
              <h3 className="font-display text-[17px] font-semibold text-white">{f.title}</h3>
              <p className="mt-1 text-[14px] leading-relaxed text-secondary">{f.description}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  </div>
);

export default AboutSnapshot;
