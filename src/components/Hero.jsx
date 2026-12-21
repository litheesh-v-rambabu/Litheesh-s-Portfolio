import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { profile, resumePdf } from "../constants";
import { IconArrowRight, IconDownload, IconGithub, IconLinkedin, IconPin } from "./ui/Icons";

const fade = (delay) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
});

// Home page intro, above the fold: name, role, one-sentence value, and the
// main actions. Sits on the original site's wave artwork, recolored to the accent.
const Hero = () => (
  <section className="relative isolate flex min-h-[100svh] items-center pb-16 pt-28 sm:pt-32" aria-label="Introduction">
    <div
      aria-hidden
      className="absolute inset-x-0 top-0 -z-10 h-full bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url(/herobg.webp)",
        maskImage: "linear-gradient(to bottom, black 70%, transparent)",
        WebkitMaskImage: "linear-gradient(to bottom, black 70%, transparent)",
      }}
    />

    <div className="container-x grid w-full items-center gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16 xl:gap-24">
      <div>
        <motion.p {...fade(0.05)} className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.06] px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.12em] text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          {profile.availability}
        </motion.p>

        <motion.h1
          {...fade(0.1)}
          className="mt-7 font-display text-[44px] font-extrabold uppercase leading-[0.92] tracking-[-0.04em] text-white sm:text-[60px] lg:text-[68px] 2xl:text-[80px]"
        >
          {profile.name}
        </motion.h1>

        <motion.p {...fade(0.16)} className="mt-5 font-mono text-[14px] uppercase tracking-[0.14em] text-white/80 sm:text-[16px]">
          {profile.role}
        </motion.p>

        <motion.p {...fade(0.22)} className="mt-5 max-w-xl text-[17px] leading-relaxed text-secondary sm:text-[19px]">
          {profile.tagline}
        </motion.p>

        <motion.div {...fade(0.3)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Link to="/#work" className="btn-primary h-12 px-6 text-[15px]">
            View projects <IconArrowRight width={17} height={17} />
          </Link>
          <Link to="/#contact" className="btn-ghost h-12 px-6 text-[15px]">
            Contact me
          </Link>
          {resumePdf && (
            <a href={resumePdf} download className="btn-ghost h-12 px-6 text-[15px]">
              <IconDownload width={17} height={17} /> Resume
            </a>
          )}
        </motion.div>

        <motion.div {...fade(0.36)} className="mt-6 flex items-center gap-1 text-secondary">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-xl transition-colors hover:bg-white/5 hover:text-white">
            <IconGithub width={20} height={20} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-xl transition-colors hover:bg-white/5 hover:text-white">
            <IconLinkedin width={20} height={20} />
          </a>
          <span className="ml-3 inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-[0.12em]">
            <IconPin width={15} height={15} /> {profile.location}
          </span>
        </motion.div>
      </div>

      <motion.figure
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:mr-0 xl:max-w-[380px] 2xl:max-w-[420px]"
      >
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-violet/15 to-surface shadow-[0_30px_70px_-35px_rgba(0,0,0,0.9)]">
          <img
            src="/profile.webp"
            width="900"
            height="1200"
            alt={`${profile.name}, ${profile.role}`}
            className="aspect-[3/4] w-full object-contain object-bottom"
            loading="eager"
            fetchpriority="high"
          />
        </div>
      </motion.figure>
    </div>
  </section>
);

export default Hero;
