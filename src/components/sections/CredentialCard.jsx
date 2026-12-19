import Reveal from "../ui/Reveal";
import { IconArrowUpRight, IconAward } from "../ui/Icons";

// One certification or achievement.
const CredentialCard = ({ item, index = 0 }) => (
  <Reveal delay={Math.min(index, 6) * 0.05} className="h-full">
    <article className="card card-hover relative flex h-full flex-col overflow-hidden p-5 sm:p-6">
      <div className="flex items-start gap-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-violet/30 bg-violet/10 text-violet" aria-hidden>
          <IconAward width={20} height={20} />
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">{item.date}</p>
          <h3 className="mt-1.5 font-display text-[18px] font-bold leading-snug tracking-[-0.01em] text-white">{item.title}</h3>
          <p className="mt-1 text-[13px] text-secondary line-clamp-2">{item.subtitle}</p>
        </div>
      </div>
      {item.description && <p className="mt-4 text-[14px] leading-relaxed text-secondary">{item.description}</p>}
      <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-4">
        {(item.tags || []).map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1 text-[13px] font-medium text-teal hover:text-white"
          >
            {item.linkLabel || "View"} <IconArrowUpRight width={15} height={15} />
          </a>
        )}
      </div>
    </article>
  </Reveal>
);

export default CredentialCard;
