import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";

import { projects } from "../../constants";
import { slugify } from "../../utils/slug";
import { IconSearch, IconClose } from "../ui/Icons";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "aiml", label: "AI / ML" },
  { id: "web", label: "Web" },
];

// Filterable, searchable grid. The open project lives in the URL hash
// (/projects#smartsnow) so a project can be linked to and shared directly.
const ProjectExplorer = ({ items = projects, showControls = true, limit }) => {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const { hash, pathname } = useLocation();
  const navigate = useNavigate();

  const openProject = useMemo(
    () => (hash ? items.find((p) => slugify(p.name) === hash.slice(1)) : null),
    [hash, items]
  );

  const setOpen = (p) =>
    navigate(p ? `${pathname}#${slugify(p.name)}` : pathname, { replace: !p, preventScrollReset: true });

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((p) => {
      if (filter !== "all" && p.category !== filter) return false;
      if (!q) return true;
      const hay = `${p.name} ${p.description} ${(p.tags || []).map((t) => t.name).join(" ")}`.toLowerCase();
      return q.split(/\s+/).every((t) => hay.includes(t));
    });
    return limit ? list.slice(0, limit) : list;
  }, [items, filter, query, limit]);

  const counts = useMemo(
    () => ({
      all: items.length,
      aiml: items.filter((p) => p.category === "aiml").length,
      web: items.filter((p) => p.category === "web").length,
    }),
    [items]
  );

  return (
    <div>
      {showControls && (
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div role="tablist" aria-label="Filter projects" className="glass inline-flex w-fit rounded-xl p-1">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`relative rounded-lg px-4 py-2 font-mono text-[12px] uppercase tracking-[0.08em] transition-colors ${
                  filter === f.id ? "text-white" : "text-secondary hover:text-white"
                }`}
              >
                {filter === f.id && (
                  <motion.span layoutId="proj-filter" className="absolute inset-0 -z-10 rounded-lg bg-white/[0.09] ring-1 ring-white/10" />
                )}
                {f.label}
                <span className="ml-1.5 font-mono text-[11px] text-muted">{counts[f.id]}</span>
              </button>
            ))}
          </div>

          <label className="glass flex h-11 items-center gap-2 rounded-xl px-3 sm:w-72">
            <IconSearch width={16} height={16} className="text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by name or tech…"
              className="flex-1 bg-transparent text-[14px] text-white outline-none placeholder:text-muted"
              aria-label="Filter projects by name or technology"
            />
            {query && (
              <button onClick={() => setQuery("")} aria-label="Clear filter" className="text-muted hover:text-white">
                <IconClose width={16} height={16} />
              </button>
            )}
          </label>
        </div>
      )}

      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i} onOpen={setOpen} />
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 && (
        <p className="py-16 text-center text-[14px] text-muted">
          No projects match “{query}”.{" "}
          <button className="text-teal hover:underline" onClick={() => { setQuery(""); setFilter("all"); }}>
            Clear filters
          </button>
        </p>
      )}

      <AnimatePresence>
        {openProject && <ProjectModal key={openProject.name} project={openProject} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </div>
  );
};

export default ProjectExplorer;
