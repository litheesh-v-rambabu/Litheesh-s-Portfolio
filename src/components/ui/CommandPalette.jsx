import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import { navLinks, projects, experiences, certifications, achievements, contacts, profile } from "../../constants";
import { slugify } from "../../utils/slug";
import {
  IconSearch, IconHome, IconUser, IconBriefcase, IconCode, IconAward, IconMail,
  IconArrowUpRight, IconCopy, IconFile, contactIcon,
} from "./Icons";

const PaletteContext = createContext({ open: () => {} });
export const useCommandPalette = () => useContext(PaletteContext);

const pageIcon = { Home: IconHome, About: IconUser, Experience: IconBriefcase, Projects: IconCode, Certifications: IconAward, Achievements: IconAward, Contact: IconMail };

// Builds the searchable list once from the site's data.
const buildItems = () => {
  const items = [];
  navLinks.forEach((l) =>
    items.push({ group: "Pages", label: l.title, hint: l.path, icon: pageIcon[l.title] || IconArrowUpRight, action: { to: l.path } })
  );
  projects.forEach((p) =>
    items.push({
      group: "Projects",
      label: p.name,
      hint: p.category === "aiml" ? "AI / ML" : "Web",
      keywords: (p.tags || []).map((t) => t.name).join(" "),
      icon: IconCode,
      action: { to: `/projects#${slugify(p.name)}` },
    })
  );
  experiences.forEach((e) =>
    items.push({ group: "Experience", label: `${e.title}, ${e.company_name}`, hint: e.date, icon: IconBriefcase, action: { to: "/experience" } })
  );
  certifications.forEach((c) =>
    items.push({ group: "Certifications", label: c.title, hint: c.subtitle, icon: IconAward, action: { to: "/certifications" } })
  );
  achievements.forEach((c) =>
    items.push({ group: "Achievements", label: c.title, hint: c.subtitle, icon: IconAward, action: { to: "/achievements" } })
  );
  contacts
    .filter((c) => c.type === "link")
    .forEach((c) => items.push({ group: "Links", label: `Open ${c.name}`, icon: contactIcon(c.name), action: { href: c.link } }));
  items.push({ group: "Actions", label: "Copy email address", hint: profile.email, icon: IconCopy, action: { copy: profile.email } });
  if (profile.resumeUrl) {
    items.push({ group: "Actions", label: "Open resume (PDF)", icon: IconFile, action: { href: profile.resumeUrl } });
  }
  return items;
};

const score = (item, q) => {
  if (!q) return 1;
  const hay = `${item.label} ${item.hint || ""} ${item.keywords || ""} ${item.group}`.toLowerCase();
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.every((t) => hay.includes(t))) return 0;
  return item.label.toLowerCase().startsWith(terms[0]) ? 2 : 1;
};

const Palette = ({ onClose }) => {
  const navigate = useNavigate();
  const allItems = useMemo(buildItems, []);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState("");
  const listRef = useRef(null);

  const results = useMemo(
    () =>
      allItems
        .map((it) => ({ it, s: score(it, query) }))
        .filter((r) => r.s > 0)
        .sort((a, b) => b.s - a.s)
        .map((r) => r.it)
        .slice(0, 40),
    [allItems, query]
  );

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-idx="${active}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const run = useCallback(
    async (item) => {
      if (!item) return;
      const { to, href, copy } = item.action;
      if (copy) {
        try {
          await navigator.clipboard.writeText(copy);
          setToast("Copied to clipboard");
          setTimeout(onClose, 700);
        } catch {
          window.location.href = `mailto:${copy}`;
        }
        return;
      }
      onClose();
      if (href) window.open(href, "_blank", "noopener,noreferrer");
      else if (to) navigate(to);
    },
    [navigate, onClose]
  );

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[active]);
    }
  };

  // Render results with group headings
  let lastGroup = null;

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Search the site"
        initial={{ opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.98 }}
        transition={{ duration: 0.18 }}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d18]/95 shadow-2xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4">
          <IconSearch className="text-muted" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search projects, pages, skills…"
            className="h-14 flex-1 bg-transparent text-[15px] text-white outline-none placeholder:text-muted"
            aria-label="Search"
          />
          <span className="kbd">Esc</span>
        </div>

        <ul ref={listRef} className="max-h-[55vh] overflow-y-auto p-2" role="listbox">
          {results.length === 0 && (
            <li className="px-3 py-10 text-center text-[14px] text-muted">No matches for “{query}”.</li>
          )}
          {results.map((item, idx) => {
            const showGroup = item.group !== lastGroup;
            lastGroup = item.group;
            const Icon = item.icon;
            return (
              <li key={`${item.group}-${item.label}`}>
                {showGroup && (
                  <p className="px-3 pb-1 pt-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted">{item.group}</p>
                )}
                <button
                  data-idx={idx}
                  role="option"
                  aria-selected={idx === active}
                  onMouseMove={() => setActive(idx)}
                  onClick={() => run(item)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                    idx === active ? "bg-white/[0.07] text-white" : "text-secondary"
                  }`}
                >
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 ${idx === active ? "text-teal" : ""}`}>
                    <Icon width={16} height={16} />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[14px]">{item.label}</span>
                  {item.hint && <span className="hidden shrink-0 truncate text-[12px] text-muted sm:block max-w-[40%]">{item.hint}</span>}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-[11.5px] text-muted">
          <span className="flex items-center gap-1.5">
            <span className="kbd">↑</span><span className="kbd">↓</span> to move <span className="kbd ml-2">↵</span> to open
          </span>
          {toast ? <span className="text-teal">{toast}</span> : <span>{results.length} results</span>}
        </div>
      </motion.div>
    </motion.div>
  );
};

export const CommandPaletteProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const onKey = (e) => {
      const typing = ["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((v) => !v);
      } else if (e.key === "/" && !typing) {
        e.preventDefault();
        setIsOpen(true);
      } else if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
  }, [isOpen]);

  return (
    <PaletteContext.Provider value={{ open }}>
      {children}
      <AnimatePresence>{isOpen && <Palette onClose={close} />}</AnimatePresence>
    </PaletteContext.Provider>
  );
};
