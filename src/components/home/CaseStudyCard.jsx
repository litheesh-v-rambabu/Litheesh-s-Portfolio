import Reveal from "../ui/Reveal";
import PipelineDiagram from "./PipelineDiagram";
import { IconGithub, IconArrowUpRight } from "../ui/Icons";

// One project as a short case study: visual, problem → solution → impact,
// stack, and clear links. Every card shares the same radius, padding and
// 16:9 visual so the grid stays even.
const CaseStudyCard = ({ project, index }) => (
  <Reveal delay={(index % 2) * 0.06} as="article" className="h-full">
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface/80 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1 hover:border-violet/50 hover:shadow-[0_28px_60px_-30px_rgba(145,94,255,0.45)]">
      {/* Visual: screenshot if there is one, otherwise the architecture diagram */}
      <div className="aspect-[16/9] w-full border-b border-white/10">
        {project.image ? (
          <img src={project.image} alt={`${project.name} screenshot`} className="h-full w-full object-cover object-top" loading="lazy" />
        ) : (
          <PipelineDiagram steps={project.pipeline} />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-violet">{project.tag}</p>
        <h3 className="mt-2.5 font-display text-[24px] font-extrabold uppercase leading-[1] tracking-[-0.025em] text-white">{project.name}</h3>

        <dl className="mt-5 space-y-4 text-[15px] leading-relaxed">
          <div>
            <dt className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-muted">Problem</dt>
            <dd className="mt-1 text-secondary">{project.problem}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-muted">Solution</dt>
            <dd className="mt-1 text-secondary">{project.solution}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-muted">Impact</dt>
            <dd className="mt-2">
              <ul className="grid gap-2 sm:grid-cols-2">
                {project.impact.map((m) => (
                  <li key={m.text} className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3">
                    <strong className="block font-display text-[22px] font-extrabold tracking-[-0.02em] text-white">{m.metric}</strong>
                    <span className="text-[13px] leading-snug text-secondary">{m.text}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
          {project.stack.map((t) => (
            <li key={t} className="rounded-md bg-white/[0.05] px-2 py-1 text-[12px] text-white/75">{t}</li>
          ))}
        </ul>

        {/* Links */}
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-primary h-11 px-5 text-[14px]">
              Live demo <IconArrowUpRight width={16} height={16} />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`${project.demo ? "btn-ghost" : "btn-primary"} h-11 px-5 text-[14px]`}
            >
              <IconGithub width={17} height={17} /> Source code
            </a>
          )}
        </div>
      </div>
    </div>
  </Reveal>
);

export default CaseStudyCard;
