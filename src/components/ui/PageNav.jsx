import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../../constants";
import { IconArrowRight } from "./Icons";

// "Previous / Next" links at the foot of each inner page, in menu order,
// so a visitor can read the whole site without going back to the menu.
const PageNav = () => {
  const { pathname } = useLocation();
  const pages = navLinks.filter((l) => l.path !== "/");
  const i = pages.findIndex((l) => l.path === pathname);
  if (i === -1) return null;

  const prev = i > 0 ? pages[i - 1] : { path: "/", title: "Home" };
  const next = i < pages.length - 1 ? pages[i + 1] : { path: "/", title: "Home" };

  const cell =
    "group flex flex-1 flex-col gap-1 rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-5 transition-colors hover:border-violet/50 sm:px-6";

  return (
    <nav aria-label="Page" className="container-x pb-6">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link to={prev.path} className={cell}>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Previous</span>
          <span className="font-display text-[22px] font-extrabold uppercase tracking-[-0.02em] text-white">
            <span className="mr-2 inline-block text-violet transition-transform group-hover:-translate-x-1">←</span>
            {prev.title}
          </span>
        </Link>
        <Link to={next.path} className={`${cell} sm:items-end sm:text-right`}>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Next</span>
          <span className="inline-flex items-center gap-2 font-display text-[22px] font-extrabold uppercase tracking-[-0.02em] text-white">
            {next.title}
            <IconArrowRight width={20} height={20} className="text-violet transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </nav>
  );
};

export default PageNav;
