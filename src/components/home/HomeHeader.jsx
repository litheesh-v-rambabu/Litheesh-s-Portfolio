import Reveal from "../ui/Reveal";

// Section heading for the home page: small label, title, optional line.
const HomeHeader = ({ label, title, description, align = "left" }) => (
  <Reveal className={`mb-12 max-w-2xl sm:mb-14 ${align === "center" ? "mx-auto text-center" : ""}`}>
    <p className="font-mono text-[12.5px] uppercase tracking-[0.14em] text-white/70">{label}</p>
    <h2 className="mt-4 font-display text-[32px] font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-white sm:text-[46px]">{title}</h2>
    {description && <p className="mt-4 text-[16px] leading-relaxed text-secondary sm:text-[17px]">{description}</p>}
  </Reveal>
);

export default HomeHeader;
