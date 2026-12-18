import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import { profile, contacts, projects, certifications, achievements, experiences } from "../constants";
import { useCommandPalette } from "./ui/CommandPalette";
import { IconArrowRight, IconDownload, IconPin, IconCap, contactIcon } from "./ui/Icons";

// Cycles through profile.roles with a soft slide.
const RotatingRole = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-flex h-[1.15em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="gradient-text whitespace-nowrap"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

const fade = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

const Hero = () => {
  const { open } = useCommandPalette();
  const socials = contacts.filter((c) => c.type === "link");

  const stats = [
    { value: `${new Date().getFullYear() - 2023}+`, label: "Years building ML & web" },
    { value: `${projects.length}`, label: "Projects shipped" },
    { value: `${experiences.length}`, label: "Roles across AI & software" },
    { value: `${certifications.length + achievements.length}`, label: "Credentials & publications" },
  ];

  return (
    <section className="relative pt-32 sm:pt-40" aria-label="Introduction">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        {/* Text */}
        <div>
          <motion.div {...fade(0.05)} className="chip w-fit border-emerald-400/20 text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-dot" />
            {profile.availability}
          </motion.div>

          <motion.h1
            {...fade(0.12)}
            className="mt-6 font-display text-[44px] font-bold leading-[1.02] tracking-tight text-white xs:text-[54px] sm:text-[68px] lg:text-[76px]"
          >
            Hi, I'm {profile.firstName}.
            <span className="mt-2 block text-[26px] font-semibold leading-tight text-secondary xs:text-[30px] sm:text-[40px]">
              I build <RotatingRole />
            </span>
          </motion.h1>

          <motion.p {...fade(0.2)} className="mt-6 max-w-xl text-[16px] leading-relaxed text-secondary sm:text-[18px]">
            {profile.tagline}
          </motion.p>

          <motion.div {...fade(0.28)} className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/projects" className="btn-primary h-12 px-6">
              See my work <IconArrowRight width={16} height={16} />
            </Link>
            {profile.resumeUrl ? (
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost h-12 px-6">
                <IconDownload width={16} height={16} /> Resume
              </a>
            ) : (
              <Link to="/contact" className="btn-ghost h-12 px-6">
                Get in touch
              </Link>
            )}
            <div className="ml-1 flex items-center gap-1">
              {socials.map((s) => {
                const Icon = contactIcon(s.name);
                return (
                  <a
                    key={s.name}
                    href={s.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="grid h-12 w-12 place-items-center rounded-xl text-secondary transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <Icon width={20} height={20} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.button
            {...fade(0.36)}
            onClick={open}
            className="mt-8 hidden items-center gap-2 text-[13px] text-muted transition-colors hover:text-secondary sm:flex"
          >
            Tip: press <span className="kbd">{isMac ? "⌘" : "Ctrl"}</span>
            <span className="kbd">K</span> to jump to any project or page
          </motion.button>
        </div>

        {/* Portrait card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[380px]"
        >
          <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-teal/30 via-sky-400/10 to-violet/30 blur-3xl" />
          <div className="gradient-border relative overflow-hidden rounded-[32px] bg-surface">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(46,230,197,0.22),transparent_62%)]" />
            <img
              src="/profile.webp"
              width="900"
              height="1200"
              alt={`${profile.name}, ${profile.role}`}
              className="relative aspect-[3/4] w-full object-contain object-bottom"
              loading="eager"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex flex-col gap-2">
              <p className="font-display text-[20px] font-semibold text-white">{profile.name}</p>
              <p className="flex items-center gap-1.5 text-[13px] text-secondary">
                <IconPin width={14} height={14} /> {profile.location}
              </p>
            </div>
          </div>

          {/* Floating cards */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="glass absolute -left-4 top-10 hidden rounded-2xl px-3.5 py-2.5 shadow-card sm:block"
          >
            <p className="font-mono text-[10.5px] uppercase tracking-widest text-muted">Focus</p>
            <p className="text-[13px] font-medium text-white">LLMs · RAG · Vision</p>
          </motion.div>
          {profile.education[0] && (
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="glass absolute -right-4 top-1/2 hidden max-w-[200px] items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-card sm:flex"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-violet/15 text-violet">
                <IconCap width={16} height={16} />
              </span>
              <span className="text-[12px] leading-snug text-secondary">
                <span className="block font-medium text-white">{profile.education[0].degree}</span>
                {profile.education[0].school}
              </span>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Stats strip */}
      <div className="container-x mt-20">
        <motion.dl
          {...fade(0.45)}
          className="glass grid grid-cols-2 divide-white/[0.06] overflow-hidden rounded-2xl sm:grid-cols-4 sm:divide-x"
        >
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse px-5 py-6 sm:px-7">
              <dt className="text-[12.5px] text-secondary">{s.label}</dt>
              <dd className="font-display text-[34px] font-bold text-white">{s.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};

export default Hero;
