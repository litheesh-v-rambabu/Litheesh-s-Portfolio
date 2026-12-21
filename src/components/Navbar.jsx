import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import { navLinks, profile } from "../constants";
import LogoMark from "./ui/Logo";
import { useCommandPalette } from "./ui/CommandPalette";
import { IconSearch, IconMenu, IconClose, IconDownload, IconArrowRight } from "./ui/Icons";

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { open: openPalette } = useCommandPalette();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile sheet whenever the route changes
  useEffect(() => setOpen(false), [pathname]);

  // Lock page scroll while the mobile sheet is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] btn-primary">
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
        {/* Same width and side padding as the page, so the logo lines up with the content below */}
        <div className="container-x">
        <nav
          aria-label="Main"
          className={`-mx-3 flex items-center justify-between gap-3 rounded-2xl px-3 py-2 transition-all duration-300 sm:-mx-4 sm:px-4 ${
            scrolled ? "glass shadow-card" : "border border-transparent"
          }`}
        >
          {/* Brand */}
          <Link to="/" className="flex min-w-0 items-center gap-2 rounded-xl pr-2 sm:gap-2.5" aria-label={`${profile.shortName}, home`}>
            <LogoMark size={40} className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
            <span className="whitespace-nowrap font-display text-[14px] font-extrabold uppercase tracking-[-0.02em] text-white xs:text-[16px] sm:text-[17px]">
              {profile.shortName}
            </span>
          </Link>

          {/* Desktop links with a sliding active pill */}
          <ul className="hidden items-center gap-1 rounded-xl p-1 xl:flex">
            {navLinks.map((l) => (
              <li key={l.path} className="relative">
                <NavLink
                  to={l.path}
                  end={l.path === "/"}
                  className={({ isActive }) =>
                    `relative z-10 block rounded-lg px-3 py-2 font-mono text-[12px] uppercase tracking-[0.08em] transition-colors ${
                      isActive ? "text-white" : "text-secondary hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-10 rounded-lg bg-white/[0.08] ring-1 ring-white/10"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      {l.title}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right side: search + resume / contact */}
          <div className="flex items-center gap-2">
            <button
              onClick={openPalette}
              className="hidden h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 text-[13px] text-secondary transition-colors hover:border-white/25 hover:text-white xs:flex"
              aria-label="Search the site"
            >
              <IconSearch width={16} height={16} />
              <span className="hidden md:inline xl:hidden 2xl:inline">Search</span>
              <span className="kbd hidden md:inline-flex xl:hidden 2xl:inline-flex">{isMac ? "⌘K" : "Ctrl K"}</span>
            </button>

            {profile.resumeUrl ? (
              <a href={profile.resumeUrl} download className="btn-primary hidden h-10 px-4 sm:inline-flex">
                <IconDownload width={16} height={16} /> Resume
              </a>
            ) : (
              <Link to="/contact" className="btn-primary hidden h-10 px-4 sm:inline-flex">
                Let's talk <IconArrowRight width={16} height={16} />
              </Link>
            )}

            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-white xl:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </nav>
        </div>
      </header>

      {/* Mobile / tablet full-screen sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-primary/95 backdrop-blur-xl xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <nav aria-label="Mobile" className="container-x flex h-full flex-col justify-between pb-10 pt-28">
              <ul className="flex flex-col">
                {navLinks.map((l, i) => (
                  <motion.li
                    key={l.path}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                    className="border-b border-white/[0.06]"
                  >
                    <NavLink
                      to={l.path}
                      end={l.path === "/"}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-4 font-display text-[30px] font-extrabold uppercase tracking-[-0.03em] ${
                          isActive ? "text-white" : "text-secondary"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>
                            <span className="mr-3 font-mono text-[12px] text-muted">0{i + 1}</span>
                            {l.title}
                          </span>
                          {isActive && <span className="h-2.5 w-2.5 rounded-full bg-violet" />}
                        </>
                      )}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => {
                    setOpen(false);
                    openPalette();
                  }}
                  className="btn-ghost h-12"
                >
                  <IconSearch width={16} height={16} /> Search the site
                </button>
                <p className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.1em] text-secondary">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-dot" />
                  {profile.availability}
                </p>
                {profile.resumeUrl && (
                  <a href={profile.resumeUrl} download className="btn-primary h-12">
                    <IconDownload width={16} height={16} /> Download resume
                  </a>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
