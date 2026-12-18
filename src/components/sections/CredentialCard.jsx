import Reveal from "../ui/Reveal";
import { IconArrowUpRight } from "../ui/Icons";

// One certification or achievement. Uses the entry's own accent colour.
const CredentialCard = ({ item, index = 0 }) => (
  <Reveal delay={Math.min(index, 6) * 0.05} className="h-full">
    <article className="card card-hover relative flex h-full flex-col overflow-hidden p-5 sm:p-6">
      <span
        aria-hidden
        className="absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl"
        style={{ background: `${item.color || "#2ee6c5"}33` }}
      />
      <div className="flex items-start gap-4">
        <span
          className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-[22px]"
          style={{ background: `${item.color || "#2ee6c5"}1a`, border: `1px solid ${item.color || "#2ee6c5"}40` }}
          aria-hidden
        >
          {item.icon}
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[11.5px] text-muted">{item.date}</p>
          <h3 className="mt-1 font-display text-[17px] font-semibold leading-snug text-white">{item.title}</h3>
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
