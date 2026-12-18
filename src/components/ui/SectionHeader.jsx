import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import { IconArrowRight } from "./Icons";

// Shared heading for every section: small mono eyebrow, big title, optional
// one-line description and an optional "see all" link on the right.
const SectionHeader = ({ eyebrow, title, description, action, index }) => (
  <Reveal className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div className="max-w-2xl">
      <p className="eyebrow">
        {index && <span className="text-muted mr-2">{index}</span>}
        {eyebrow}
      </p>
      <h2 className="heading mt-3">{title}</h2>
      {description && (
        <p className="mt-4 text-[15px] leading-relaxed text-secondary sm:text-[16px]">{description}</p>
      )}
    </div>
    {action && (
      <Link
        to={action.to}
        className="group inline-flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-teal hover:text-white transition-colors"
      >
        {action.label}
        <IconArrowRight className="transition-transform group-hover:translate-x-1" />
      </Link>
    )}
  </Reveal>
);

export default SectionHeader;
