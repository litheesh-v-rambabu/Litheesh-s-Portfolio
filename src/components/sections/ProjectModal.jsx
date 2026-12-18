import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { IconArrowUpRight, IconClose, IconGithub } from "../ui/Icons";

// Full details for one project: summary, metrics, highlights, stack and links.
const ProjectModal = ({ project, onClose }) => {
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[65] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onMouseDown={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-white/10 bg-[#100d25] sm:rounded-3xl"
      >
        {project.image && (
          <img src={project.image} alt="" className="h-52 w-full object-cover object-top sm:h-64" />
        )}

        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close"
          className="glass absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-white"
        >
          <IconClose />
        </button>

        <div className="p-6 sm:p-8">
          <p className="eyebrow">{project.category === "aiml" ? "AI / ML project" : "Web project"}</p>
          <h2 id="project-title" className="mt-2 font-display text-[26px] font-bold leading-tight text-white sm:text-[30px]">
            {project.name}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-secondary">{project.description}</p>

          {project.metrics && (
            <div className="mt-6 grid grid-cols-3 gap-3">
              {project.metrics.map((m) => (
                <div key={m.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-center">
                  <p className="font-display text-[20px] font-bold" style={{ color: m.color }}>{m.value}</p>
                  <p className="mt-1 text-[11.5px] text-secondary">{m.label}</p>
                </div>
              ))}
            </div>
          )}

          {project.bullets?.length > 0 && (
            <>
              <h3 className="mt-7 font-mono text-[11.5px] uppercase tracking-[0.18em] text-muted">Highlights</h3>
              <ul className="mt-3 space-y-2.5">
                {project.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-[14.5px] leading-relaxed text-white/85">
                    <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-teal" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          <h3 className="mt-7 font-mono text-[11.5px] uppercase tracking-[0.18em] text-muted">Stack</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t.name} className="chip text-white/80">{t.name}</span>
            ))}
          </div>

          {(project.source_code_link || project.live_site_link) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.live_site_link && (
                <a href={project.live_site_link} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Visit live site <IconArrowUpRight width={16} height={16} />
                </a>
              )}
              {project.source_code_link && (
                <a href={project.source_code_link} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <IconGithub width={16} height={16} /> View code
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectModal;
