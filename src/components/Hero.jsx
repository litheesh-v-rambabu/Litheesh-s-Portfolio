import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { profile, contacts, highlights, now } from "../constants";
import { IconArrowRight, IconDownload, IconPin, contactIcon } from "./ui/Icons";

const fade = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

// Home page intro: who, what, now, and the three ways in (work, contact, links),
// over the original site's purple wave artwork.
const Hero = () => {
  const socials = contacts.filter((c) => c.type === "link");
  const email = contacts.find((c) => c.name === "Email");

  return (
    <section className="relative isolate pt-32 sm:pt-40" aria-label="Introduction">
      {/* Original wave artwork, fading into the page */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[115%] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url(/herobg.webp)",
          maskImage: "linear-gradient(to bottom, black 65%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black 65%, transparent)",
        }}
      />

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.35fr_1fr]">
        {/* Text */}
        <div>
          <motion.p {...fade(0.05)} className="chip w-fit border-emerald-400/25 text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-dot" />
            {profile.availability}
          </motion.p>

          <motion.h1
            {...fade(0.12)}
            className="mt-6 font-display text-[42px] font-bold leading-[1.05] tracking-tight text-white xs:text-[52px] sm:text-[64px] lg:text-[72px]"
          >
            Hi, I'm <span className="text-violet">{profile.firstName}</span>
            <span className="mt-3 block text-[24px] font-semibold leading-tight xs:text-[28px] sm:text-[36px]">
              <span className="gradient-text">{profile.role}</span>
            </span>
          </motion.h1>

          <motion.p {...fade(0.2)} className="mt-6 max-w-xl text-[16px] leading-relaxed text-secondary sm:text-[18px]">
            {profile.tagline}
          </motion.p>

          <motion.p {...fade(0.26)} className="mt-5 flex max-w-xl items-start gap-2 text-[14px] text-white/80">
            <span className="mt-[3px] shrink-0 rounded-md bg-violet/15 px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-violet">
              Now
            </span>
            <span>{now}</span>
          </motion.p>

          <motion.div {...fade(0.32)} className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/projects" className="btn-primary h-12 px-6">
              View projects <IconArrowRight width={16} height={16} />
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
            <div className="flex items-center gap-1">
              {[...socials, ...(email ? [email] : [])].map((s) => {
                const Icon = contactIcon(s.name);
                return (
                  <a
                    key={s.name}
                    href={s.link}
                    {...(s.type === "link" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    aria-label={s.name}
                    title={s.name}
                    className="grid h-12 w-12 place-items-center rounded-xl text-secondary transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <Icon width={20} height={20} />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.figure
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[340px]"
        >
          <div className="overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-violet/25 via-surface to-surface">
            <img
              src="/profile.webp"
              width="900"
              height="1200"
              alt={`${profile.name}, ${profile.role}`}
              className="aspect-[3/4] w-full object-contain object-bottom"
              loading="eager"
            />
          </div>
          <figcaption className="mt-4 flex items-center justify-center gap-1.5 text-[13px] text-secondary">
            <IconPin width={14} height={14} /> {profile.location}
          </figcaption>
        </motion.figure>
      </div>

      {/* Impact numbers from the resume */}
      <div className="container-x mt-16 sm:mt-20">
        <motion.dl {...fade(0.4)} className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.label} className="card flex flex-col-reverse gap-1 px-5 py-5">
              <dt className="text-[13px] leading-snug text-secondary">
                {h.label}
                <span className="mt-1 block text-[12px] text-muted">{h.where}</span>
              </dt>
              <dd className="font-display text-[26px] font-bold text-white sm:text-[30px]">{h.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};

export default Hero;
