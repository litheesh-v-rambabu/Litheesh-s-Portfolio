import Reveal from "../ui/Reveal";
import { proof, recognitions, testimonials } from "../../constants";
import { IconAward, IconArrowUpRight } from "../ui/Icons";

// Where Litheesh has worked and studied, plus recognitions. Each name is a
// uniform tile; an entry with a `logo` shows the logo instead.
const ProofStrip = () => (
  <div>
    <Reveal as="ul" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {proof.map((p) => (
        <li
          key={p.name}
          className="flex h-[92px] flex-col items-center justify-center rounded-xl border border-white/10 bg-white/[0.025] px-3 text-center transition-colors hover:border-white/20"
        >
          {p.logo ? (
            <img src={p.logo} alt={p.name} className="h-8 w-auto object-contain opacity-80" loading="lazy" />
          ) : (
            <span className="font-display text-[17px] font-extrabold uppercase leading-tight tracking-[-0.02em] text-white/90">{p.name}</span>
          )}
          <span className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">{p.note}</span>
        </li>
      ))}
    </Reveal>

    <Reveal as="ul" delay={0.08} className="mt-6 grid gap-3 md:grid-cols-3">
      {recognitions.map((r) => {
        const body = (
          <>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-violet/15 text-violet">
              <IconAward width={18} height={18} />
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-1 text-[15px] font-semibold text-white">
                {r.title}
                {r.link && <IconArrowUpRight width={14} height={14} className="text-muted" />}
              </span>
              <span className="block text-[13px] text-secondary">{r.note}</span>
            </span>
          </>
        );
        const cls = "flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-4 transition-colors";
        return (
          <li key={r.title}>
            {r.link ? (
              <a href={r.link} target="_blank" rel="noopener noreferrer" className={`${cls} hover:border-violet/50`}>{body}</a>
            ) : (
              <div className={cls}>{body}</div>
            )}
          </li>
        );
      })}
    </Reveal>

    {/* Testimonials appear here once any are added to constants */}
    {testimonials.length > 0 && (
      <Reveal as="ul" delay={0.12} className="mt-6 grid gap-3 md:grid-cols-2">
        {testimonials.map((t) => (
          <li key={t.name} className="rounded-xl border border-white/10 bg-white/[0.025] p-6">
            <p className="text-[15px] leading-relaxed text-white/90">“{t.testimonial}”</p>
            <p className="mt-4 text-[13px] text-secondary">
              <span className="font-semibold text-white">{t.name}</span>
              {t.designation && `, ${t.designation}`}
              {t.company && ` · ${t.company}`}
            </p>
          </li>
        ))}
      </Reveal>
    )}
  </div>
);

export default ProofStrip;
