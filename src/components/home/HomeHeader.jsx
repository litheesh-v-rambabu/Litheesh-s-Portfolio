import Reveal from "../ui/Reveal";

// Section heading for the home page: small label, title, optional line.
const HomeHeader = ({ label, title, description, align = "left" }) => (
  <Reveal className={`mb-12 max-w-2xl sm:mb-14 ${align === "center" ? "mx-auto text-center" : ""}`}>
    <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-violet">{label}</p>
    <h2 className="mt-3 font-display text-[30px] font-bold leading-tight tracking-tight text-white sm:text-[40px]">{title}</h2>
    {description && <p className="mt-4 text-[16px] leading-relaxed text-secondary sm:text-[17px]">{description}</p>}
  </Reveal>
);

export default HomeHeader;
