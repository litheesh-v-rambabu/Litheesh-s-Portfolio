import { Link } from "react-router-dom";
import { contacts, navLinks, profile } from "../constants";
import HexagonCoreLogo from "./ui/Logo";
import { contactIcon } from "./ui/Icons";

const Footer = () => {
  const socials = contacts.filter((c) => c.type === "link");
  return (
    <footer className="relative mt-10 border-t border-white/[0.06]">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <HexagonCoreLogo size={36} />
            <span className="font-display text-[18px] font-extrabold uppercase tracking-[-0.02em] text-white">{profile.shortName}</span>
          </Link>
          <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-secondary">
            {profile.role} in {profile.location}. I build LLM agents, RAG systems and forecasting models that ship.
          </p>
          <div className="mt-5 flex gap-1">
            {socials.map((s) => {
              const Icon = contactIcon(s.name);
              return (
                <a
                  key={s.name}
                  href={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="grid h-10 w-10 place-items-center rounded-xl text-secondary transition-colors hover:bg-white/5 hover:text-white"
                >
                  <Icon width={18} height={18} />
                </a>
              );
            })}
          </div>
        </div>

        <nav aria-label="Footer">
          <h3 className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-muted">Explore</h3>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-[14px] sm:grid-cols-1">
            {navLinks.map((l) => (
              <li key={l.path}>
                <Link to={l.path} className="text-secondary transition-colors hover:text-white">
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-muted">Say hello</h3>
          <a href={`mailto:${profile.email}`} className="mt-4 block break-all text-[15px] font-medium text-white hover:text-violet">
            {profile.email}
          </a>
          {profile.resumeUrl && (
            <a href={profile.resumeUrl} download className="mt-2 block text-[14px] text-secondary hover:text-white">
              Download resume
            </a>
          )}
          <Link to="/privacy-policy" className="mt-2 block text-[14px] text-secondary hover:text-white">
            Privacy policy
          </Link>
        </div>
      </div>
      <div className="border-t border-white/[0.06]">
        <p className="container-x py-6 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
          © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind and Framer Motion.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
