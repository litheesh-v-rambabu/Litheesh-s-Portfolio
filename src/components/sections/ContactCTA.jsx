import { useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../ui/Reveal";
import { profile } from "../../constants";
import { IconArrowRight, IconCopy, IconCheck } from "../ui/Icons";

// Closing call-to-action band used at the bottom of most pages.
const ContactCTA = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <Reveal className="container-x py-20 sm:py-28">
      <div className="gradient-border relative overflow-hidden rounded-[28px] bg-surface/80 px-6 py-12 text-center sm:px-12 sm:py-16">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,124,255,0.16),transparent_60%)]" />
        <div className="relative">
          <p className="eyebrow">What's next</p>
          <h2 className="heading mx-auto mt-3 max-w-2xl">Have a role or a project in mind? Let's talk.</h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-secondary sm:text-[16px]">
            I'm happy to chat about AI/ML roles, research collaborations or freelance work. I usually reply within a day.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/contact" className="btn-primary h-12 px-6">
              Send a message <IconArrowRight width={16} height={16} />
            </Link>
            <button onClick={copy} className="btn-ghost h-12 px-5 font-mono text-[13px]">
              {copied ? <IconCheck width={16} height={16} className="text-teal" /> : <IconCopy width={16} height={16} />}
              {copied ? "Copied!" : profile.email}
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  );
};

export default ContactCTA;
