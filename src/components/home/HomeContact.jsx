import { useState } from "react";
import Reveal from "../ui/Reveal";
import { profile, resumePdf } from "../../constants";
import { IconCopy, IconCheck, IconDownload, IconGithub, IconLinkedin, IconArrowRight } from "../ui/Icons";
import { Link } from "react-router-dom";

// Home page contact section: copy email in one click, download the resume,
// and the two profile links.
const HomeContact = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <Reveal className="rounded-3xl border border-white/10 bg-surface/80 px-6 py-12 text-center sm:px-12 sm:py-16">
      <p className="font-mono text-[12.5px] uppercase tracking-[0.14em] text-white/70">Contact</p>
      <h2 className="mx-auto mt-4 max-w-3xl font-display text-[32px] font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-white sm:text-[46px]">
        Hiring for AI, ML or forward deployed work? Let's talk.
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-secondary">
        The fastest way to reach me is email. I usually reply within a day.
      </p>

      <div className="mx-auto mt-8 flex max-w-md flex-col items-stretch gap-3 sm:max-w-none sm:flex-row sm:justify-center">
        <button
          onClick={copy}
          className="btn-primary h-12 px-6"
          aria-live="polite"
          aria-label={copied ? "Email copied" : `Copy email address ${profile.email}`}
        >
          {copied ? <IconCheck width={18} height={18} /> : <IconCopy width={18} height={18} />}
          {copied ? "Copied to clipboard" : profile.email}
        </button>
        {resumePdf && (
          <a href={resumePdf} download className="btn-ghost h-12 px-6">
            <IconDownload width={18} height={18} /> Download resume
          </a>
        )}
      </div>

      <div className="mt-6 flex items-center justify-center gap-2">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost h-12 w-12 !px-0" aria-label="GitHub">
          <IconGithub width={20} height={20} />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost h-12 w-12 !px-0" aria-label="LinkedIn">
          <IconLinkedin width={20} height={20} />
        </a>
        <Link to="/contact" className="ml-2 inline-flex h-12 items-center gap-1.5 px-2 text-[14px] font-medium text-secondary hover:text-white">
          Or send a message <IconArrowRight width={16} height={16} />
        </Link>
      </div>
    </Reveal>
  );
};

export default HomeContact;
