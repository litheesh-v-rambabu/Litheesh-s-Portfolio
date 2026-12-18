import { motion } from "framer-motion";
import { IconArrowUpRight, IconGithub } from "../ui/Icons";

const accents = {
  aiml: { from: "from-teal/25", to: "to-violet/25", text: "text-teal", label: "AI / ML" },
  web: { from: "from-sky-400/25", to: "to-fuchsia-400/20", text: "text-sky-300", label: "Web" },
};

// A project tile. AI/ML projects lead with their metrics; web projects lead
// with their screenshot. Clicking opens the detail modal.
const ProjectCard = ({ project, onOpen, index = 0 }) => {
  const a = accents[project.category] || accents.aiml;
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, delay: Math.min(index, 6) * 0.04 }}
      className="group card card-hover flex h-full flex-col overflow-hidden"
    >
      <button
        onClick={() => onOpen(project)}
        className="flex flex-1 flex-col text-left"
        aria-label={`Open details for ${project.name}`}
      >
        {/* Visual header */}
        <div className={`relative h-40 overflow-hidden bg-gradient-to-br ${a.from} ${a.to}`}>
          {project.image ? (
            <img
              src={project.image}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover object-top opacity-90 transition-transform duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="grid-bg absolute inset-0 opacity-60" />
          )}
          {project.metrics && (
            <div className="absolute inset-x-4 bottom-4 flex gap-2">
              {project.metrics.slice(0, 3).map((m) => (
                <div key={m.label} className="min-w-0 flex-1 rounded-xl border border-white/10 bg-primary/70 px-2.5 py-2 backdrop-blur">
                  <p className="truncate font-display text-[17px] font-bold leading-none" style={{ color: m.color }}>
                    {m.value}
                  </p>
                  <p className="mt-1 truncate text-[10.5px] text-secondary">{m.label}</p>
                </div>
              ))}
            </div>
          )}
          <span className={`absolute left-4 top-4 chip bg-primary/70 backdrop-blur ${a.text}`}>{a.label}</span>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="flex items-start justify-between gap-3 font-display text-[18px] font-semibold leading-snug text-white">
            {project.name}
            <IconArrowUpRight className="mt-1 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal" />
          </h3>
          <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-secondary">{project.description}</p>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
            {project.tags.slice(0, 4).map((t) => (
              <span key={t.name} className="chip">{t.name}</span>
            ))}
            {project.tags.length > 4 && <span className="chip">+{project.tags.length - 4}</span>}
          </div>
        </div>
      </button>

      {(project.source_code_link || project.live_site_link) && (
        <div className="flex gap-2 border-t border-white/[0.06] px-5 py-3">
          {project.source_code_link && (
            <a href={project.source_code_link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[13px] text-secondary hover:text-white">
              <IconGithub width={15} height={15} /> Code
            </a>
          )}
          {project.live_site_link && (
            <a href={project.live_site_link} target="_blank" rel="noopener noreferrer" className="ml-auto inline-flex items-center gap-1.5 text-[13px] text-secondary hover:text-white">
              Live site <IconArrowUpRight width={15} height={15} />
            </a>
          )}
        </div>
      )}
    </motion.article>
  );
};

export default ProjectCard;
